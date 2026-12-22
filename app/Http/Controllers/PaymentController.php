<?php

namespace App\Http\Controllers;

use App\Models\Insight;
use App\Models\PaperDownload;
use App\Models\PaperOrder;
use App\Services\InvoicePdfBuilder;
use App\Services\SumoPodService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Inertia\Inertia;
use RuntimeException;

class PaymentController extends Controller
{
    public function __construct(protected SumoPodService $sumopod)
    {
    }

    /**
     * Create a pending order and a SumoPod payment link for a research paper.
     */
    public function checkout(Request $request, string $slug)
    {
        $validator = Validator::make($request->all(), [
            'buyer_name' => ['required', 'string', 'max:120'],
            'buyer_email' => ['required', 'email', 'max:190'],
            'buyer_whatsapp' => ['nullable', 'string', 'max:30', 'regex:/^[0-9+\-\s().]{6,30}$/'],
        ]);

        if ($validator->fails()) {
            return response()->json(['message' => $validator->errors()->first()], 422);
        }

        /** @var Insight|null $paper */
        $paper = Insight::published()
            ->bySlug($slug)
            ->where('is_research_paper', true)
            ->first();

        if (!$paper) {
            return response()->json(['message' => 'Research paper not found.'], 404);
        }

        $amount = (int) ($paper->paper_price_idr ?? 0);
        if ($amount <= 0) {
            return response()->json([
                'message' => 'Pricing for this research paper has not been configured yet.',
            ], 422);
        }

        $validated = $validator->validated();
        $cleanName = trim(strip_tags((string) $validated['buyer_name']));
        if ($cleanName === '') {
            return response()->json(['message' => 'Please enter a valid buyer name.'], 422);
        }

        $normalizedEmail = strtolower(trim((string) $validated['buyer_email']));
        $cleanWhatsapp = isset($validated['buyer_whatsapp']) && trim((string) $validated['buyer_whatsapp']) !== ''
            ? trim((string) $validated['buyer_whatsapp'])
            : null;

        $order = PaperOrder::create([
            'order_id' => $this->generateOrderId(),
            'insight_id' => $paper->id,
            'amount' => $amount,
            'currency' => 'IDR',
            'status' => 'pending',
            'buyer_name' => $cleanName,
            'buyer_email' => $normalizedEmail,
            'buyer_whatsapp' => $cleanWhatsapp,
            'access_token' => Str::random(64),
        ]);

        try {
            $payment = $this->sumopod->createPayment($order);
        } catch (RuntimeException $e) {
            \Illuminate\Support\Facades\Log::warning('Checkout gateway rejected request', [
                'order_id' => $order->order_id,
                'error' => $e->getMessage(),
            ]);
            $order->update(['status' => 'failed']);
            return response()->json([
                'message' => 'Unable to reach the payment gateway. Please try again.',
            ], 502);
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error('Checkout failed', [
                'order_id' => $order->order_id,
                'error' => $e->getMessage(),
            ]);
            $order->update(['status' => 'failed']);
            return response()->json(['message' => 'Unable to reach the payment gateway. Please try again.'], 502);
        }

        $paymentLinkUrl = (string) ($payment['payment_link_url'] ?? '');
        $linkParts = $paymentLinkUrl !== '' ? @parse_url($paymentLinkUrl) : null;
        if (
            $paymentLinkUrl === ''
            || !is_array($linkParts)
            || strtolower((string) ($linkParts['scheme'] ?? '')) !== 'https'
            || empty($linkParts['host'])
        ) {
            $order->update(['status' => 'failed', 'raw_payload' => $payment]);
            return response()->json(['message' => 'Payment gateway did not return a valid checkout link.'], 502);
        }

        $order->update([
            'payment_id' => $payment['payment_id'] ?? null,
            'payment_link_url' => $paymentLinkUrl,
            'fee' => $payment['fee'] ?? null,
            'net_amount' => $payment['net_amount'] ?? null,
            'expires_at' => $payment['expires_at'] ?? null,
            'raw_payload' => $payment,
        ]);

        $this->rememberOwnedOrder($request, $order->order_id);

        return response()->json([
            'payment_link_url' => $paymentLinkUrl,
            'order_id' => $order->order_id,
        ]);
    }

    /**
     * Return page shown after the payment provider redirects the buyer back.
     */
    public function success(Request $request, ?string $order = null)
    {
        $orderId = $order ?? $request->query('order');

        if (!$orderId) {
            return Inertia::render('PaymentSuccess', ['order' => null]);
        }

        $paperOrder = PaperOrder::with('insight')->where('order_id', $orderId)->firstOrFail();
        $authorized = $this->hasValidOrderAccess($request, $paperOrder, 'success');

        if ($authorized) {
            $this->rememberOwnedOrder($request, $paperOrder->order_id);
            if ($paperOrder->isPaid() && !empty($paperOrder->buyer_email)) {
                $request->session()->put('verified_paper_email', strtolower(trim((string) $paperOrder->buyer_email)));
            }
        }

        return Inertia::render('PaymentSuccess', [
            'order' => $this->orderPayload($paperOrder, $authorized),
        ]);
    }

    public function cancel(Request $request, string $order)
    {
        $paperOrder = PaperOrder::with('insight')->where('order_id', $order)->first();
        $authorized = $paperOrder ? $this->hasValidOrderAccess($request, $paperOrder, 'cancel') : false;

        return Inertia::render('PaymentCancel', [
            'order' => $paperOrder ? $this->orderPayload($paperOrder, $authorized) : null,
        ]);
    }

    /**
     * Retrieve a buyer's paid research papers by verified Order ID or active browser session.
     */
    public function library(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'order_id' => ['nullable', 'string', 'max:40'],
            'session_restore' => ['sometimes', 'boolean'],
        ]);

        if ($validator->fails()) {
            return response()->json(['message' => $validator->errors()->first()], 422);
        }

        $validated = $validator->validated();
        $rawOrderId = strtoupper(trim((string) ($validated['order_id'] ?? '')));

        if ($rawOrderId === '') {
            if (!$request->boolean('session_restore')) {
                return response()->json(['message' => 'Please enter your Order ID.'], 422);
            }

            $sessionOrderIds = array_values(array_filter(array_map('strval', (array) $request->session()->get('paper_owned_orders', []))));
            $verifiedEmail = strtolower(trim((string) $request->session()->get('verified_paper_email', '')));

            $paidOrders = collect();
            if ($verifiedEmail !== '') {
                $paidOrders = PaperOrder::with('insight')
                    ->paid()
                    ->whereNotNull('buyer_email')
                    ->whereRaw('LOWER(TRIM(buyer_email)) = ?', [$verifiedEmail])
                    ->orderByDesc('paid_at')
                    ->orderByDesc('id')
                    ->get();
            }

            if ($paidOrders->isEmpty() && !empty($sessionOrderIds)) {
                $paidOrders = PaperOrder::with('insight')
                    ->paid()
                    ->whereIn('order_id', $sessionOrderIds)
                    ->orderByDesc('paid_at')
                    ->orderByDesc('id')
                    ->get();
            }

            $paidOrders = $paidOrders
                ->filter(fn (PaperOrder $o) => $o->insight !== null)
                ->unique('insight_id')
                ->values();

            if ($paidOrders->isEmpty()) {
                return response()->json([
                    'restored' => false,
                    'purchased' => [],
                    'catalogue' => [],
                ]);
            }

            $activeOrderId = $paidOrders->first()->order_id;
            return response()->json($this->buildLibraryPayload(
                $paidOrders,
                $activeOrderId,
                $verifiedEmail !== '' ? $verifiedEmail : (string) ($paidOrders->first()->buyer_email ?? ''),
                true
            ));
        }

        $compactInput = preg_replace('/[^A-Z0-9]/', '', $rawOrderId);
        if (strlen($compactInput) < 6) {
            return response()->json(['message' => 'Order ID not found or payment has not been completed yet.'], 404);
        }

        $matchedOrder = PaperOrder::with('insight')
            ->paid()
            ->where(function ($q) use ($rawOrderId, $compactInput) {
                $q->whereRaw('UPPER(TRIM(order_id)) = ?', [$rawOrderId])
                    ->orWhereRaw("REPLACE(UPPER(TRIM(order_id)), '-', '') = ?", [$compactInput]);
            })
            ->first();

        if (!$matchedOrder || !$matchedOrder->insight) {
            return response()->json(['message' => 'Order ID not found or payment has not been completed yet.'], 404);
        }

        $this->rememberOwnedOrder($request, $matchedOrder->order_id);
        $buyerEmail = strtolower(trim((string) ($matchedOrder->buyer_email ?? '')));
        if ($buyerEmail !== '') {
            $request->session()->put('verified_paper_email', $buyerEmail);
            $paidOrders = PaperOrder::with('insight')
                ->paid()
                ->whereNotNull('buyer_email')
                ->whereRaw('LOWER(TRIM(buyer_email)) = ?', [$buyerEmail])
                ->orderByDesc('paid_at')
                ->orderByDesc('id')
                ->get()
                ->filter(fn (PaperOrder $o) => $o->insight !== null)
                ->unique('insight_id')
                ->values();
        } else {
            $paidOrders = collect([$matchedOrder]);
        }

        return response()->json($this->buildLibraryPayload(
            $paidOrders,
            $matchedOrder->order_id,
            $buyerEmail,
            false
        ));
    }

    /**
     * Download or preview a crisp PDF invoice for an authorized order.
     */
    public function invoice(Request $request, string $order)
    {
        /** @var PaperOrder $paperOrder */
        $paperOrder = PaperOrder::with('insight')->where('order_id', $order)->firstOrFail();

        $token = (string) $request->query('token', '');
        $hasToken = $token !== ''
            && !empty($paperOrder->access_token)
            && hash_equals((string) $paperOrder->access_token, $token);

        $authorized = $hasToken
            || $this->hasValidOrderAccess($request, $paperOrder, 'success')
            || $this->hasValidOrderAccess($request, $paperOrder, 'invoice');

        abort_unless($authorized, 403, 'Unauthorized invoice access.');

        $pdfBytes = InvoicePdfBuilder::build($paperOrder);
        $safeOrderId = Str::slug((string) $paperOrder->order_id) ?: 'order';
        $filename = '8vice-invoice-' . strtoupper($safeOrderId) . '.pdf';
        $disposition = $request->boolean('inline') ? 'inline' : 'attachment';

        return response($pdfBytes, 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => $disposition . '; filename="' . $filename . '"',
            'Content-Length' => (string) strlen($pdfBytes),
            'X-Content-Type-Options' => 'nosniff',
            'Referrer-Policy' => 'no-referrer',
            'Cache-Control' => 'no-store, private',
        ]);
    }

    /**
     * Serve the purchased PDF (preview page by default, inline stream, or download).
     */
    public function download(Request $request, string $order)
    {
        /** @var PaperOrder $paperOrder */
        $paperOrder = PaperOrder::with('insight')->where('order_id', $order)->firstOrFail();

        abort_unless($paperOrder->isPaid(), 403, 'Payment has not been completed.');

        $token = (string) $request->query('token', '');
        abort_if(
            empty($paperOrder->access_token)
                || !hash_equals((string) $paperOrder->access_token, $token),
            403,
            'Invalid download token.'
        );

        $file = $this->resolvePaperFile($paperOrder->insight);
        abort_unless($file !== null, 404, 'Paper file is not available.');

        $mode = (string) $request->query('mode', '');
        $isDownload = $request->boolean('dl') || $mode === 'download';
        $isInline = $request->boolean('inline') || $mode === 'inline';

        $slug = Str::slug((string) ($paperOrder->insight?->slug ?: 'research-paper'));
        $mime = $paperOrder->insight?->paper_mime ?: 'application/pdf';
        $absolutePath = $file['source'] === 'storage'
            ? Storage::disk('local')->path($file['path'])
            : $file['path'];

        // Default browser visit opens the Google Drive-style PDF preview page first.
        if (! $isDownload && ! $isInline) {
            return Inertia::render('PaperViewer', [
                'order' => $this->orderPayload($paperOrder, true),
            ]);
        }

        if ($isInline) {
            return response()->file($absolutePath, [
                'Content-Type' => $mime,
                'Content-Disposition' => 'inline; filename="' . $slug . '.pdf"',
                'X-Content-Type-Options' => 'nosniff',
                'Referrer-Policy' => 'no-referrer',
                'Cache-Control' => 'no-store, private',
            ]);
        }

        PaperDownload::create([
            'paper_order_id' => $paperOrder->id,
            'ip_address' => $request->ip(),
            'user_agent' => Str::limit((string) $request->userAgent(), 480),
        ]);

        return response()->download($absolutePath, $slug . '.pdf', [
            'Content-Type' => $mime,
            'X-Content-Type-Options' => 'nosniff',
            'Referrer-Policy' => 'no-referrer',
            'Cache-Control' => 'no-store, private',
        ]);
    }

    /**
     * Resolve the downloadable PDF for an insight from private storage/assets only.
     *
     * @return array{source: 'storage'|'absolute', path: string}|null
     */
    protected function resolvePaperFile(?Insight $insight): ?array
    {
        $configured = (string) ($insight?->paper_file_path ?? '');
        if ($configured !== '' && Storage::disk('local')->exists($configured)) {
            return ['source' => 'storage', 'path' => $configured];
        }

        $sampleStoragePath = 'research-papers/sampel-research-paper.pdf';
        if (Storage::disk('local')->exists($sampleStoragePath)) {
            return ['source' => 'storage', 'path' => $sampleStoragePath];
        }

        $seederFallback = database_path('seeders/assets/sampel-research-paper.pdf');
        if (is_file($seederFallback)) {
            return ['source' => 'absolute', 'path' => $seederFallback];
        }

        return null;
    }

    protected function hasValidOrderAccess(Request $request, PaperOrder $order, string $kind): bool
    {
        $sig = (string) $request->query('sig', '');
        if ($sig !== '' && hash_equals($this->sumopod->receiptSignature($kind, $order), $sig)) {
            return true;
        }

        $ownedOrders = array_values(array_filter(array_map('strval', (array) $request->session()->get('paper_owned_orders', []))));
        if (in_array($order->order_id, $ownedOrders, true)) {
            return true;
        }

        $verifiedEmail = strtolower(trim((string) $request->session()->get('verified_paper_email', '')));
        if ($verifiedEmail !== '' && strtolower(trim((string) ($order->buyer_email ?? ''))) === $verifiedEmail) {
            return true;
        }

        return false;
    }

    protected function rememberOwnedOrder(Request $request, string $orderId): void
    {
        $owned = (array) $request->session()->get('paper_owned_orders', []);
        $owned[] = $orderId;
        $request->session()->put('paper_owned_orders', array_values(array_unique(array_slice($owned, -20))));
    }

    protected function buildLibraryPayload($paidOrders, string $activeOrderId, string $buyerEmail, bool $restored): array
    {
        $ownedInsightIds = $paidOrders->pluck('insight_id')->all();

        $purchased = $paidOrders->map(function (PaperOrder $order) {
            return [
                'order_id' => $order->order_id,
                'insight_id' => $order->insight_id,
                'slug' => $order->insight?->slug,
                'title' => $order->insight?->t,
                'pages_count' => $order->insight?->paper_pages ?: 58,
                'paid_at' => $order->paid_at?->toIso8601String(),
                'has_file' => $this->resolvePaperFile($order->insight) !== null,
                'view_url' => route('paper.download', ['order' => $order->order_id, 'token' => $order->access_token]),
                'download_url' => route('paper.download', ['order' => $order->order_id, 'token' => $order->access_token, 'dl' => 1]),
                'invoice_url' => route('payment.invoice', ['order' => $order->order_id, 'token' => $order->access_token]),
            ];
        })->all();

        $catalogue = Insight::researchPapers()
            ->where('paper_price_idr', '>', 0)
            ->orderByDesc('id')
            ->get()
            ->map(function (Insight $paper) use ($ownedInsightIds) {
                return [
                    'id' => $paper->id,
                    'slug' => $paper->slug,
                    'title' => $paper->t,
                    'file_format' => $paper->paper_file_format,
                    'pages_count' => $paper->paper_pages ?: 58,
                    'price_idr' => (int) ($paper->paper_price_idr ?? 0),
                    'original_price_idr' => $paper->paper_original_price_idr ? (int) $paper->paper_original_price_idr : null,
                    'is_owned' => in_array($paper->id, $ownedInsightIds, true),
                ];
            })->all();

        return [
            'restored' => $restored,
            'active_order_id' => $activeOrderId,
            'email' => $buyerEmail,
            'buyer_name' => $paidOrders->first()?->buyer_name ?? '',
            'purchased' => $purchased,
            'catalogue' => $catalogue,
        ];
    }

    protected function orderPayload(PaperOrder $order, bool $includeSensitive = true): array
    {
        $isPaid = $order->isPaid();
        $canShare = $isPaid && $includeSensitive;
        $baseRoute = $canShare
            ? route('paper.download', ['order' => $order->order_id, 'token' => $order->access_token])
            : null;

        $invoiceUrl = $includeSensitive && !empty($order->access_token)
            ? route('payment.invoice', ['order' => $order->order_id, 'token' => $order->access_token])
            : null;
        $invoiceInlineUrl = $includeSensitive && !empty($order->access_token)
            ? route('payment.invoice', ['order' => $order->order_id, 'token' => $order->access_token, 'inline' => 1])
            : null;

        return [
            'order_id' => $order->order_id,
            'status' => $order->status,
            'authorized' => $includeSensitive,
            'amount' => $order->amount,
            'currency' => $order->currency,
            'buyer_name' => $includeSensitive ? $order->buyer_name : null,
            'buyer_email' => $includeSensitive ? $order->buyer_email : null,
            'payment_method' => $includeSensitive
                ? ($order->payment_method ?: $order->payment_method_type_code ?: null)
                : null,
            'paid_at' => $order->paid_at?->toIso8601String(),
            'insight_title' => $order->insight?->t,
            'insight_slug' => $order->insight?->slug,
            'insight_cat' => $order->insight?->cat,
            'pages_count' => $order->insight?->paper_pages ?: null,
            'has_file' => $this->resolvePaperFile($order->insight) !== null,
            'view_url' => $baseRoute,
            'inline_url' => $canShare
                ? route('paper.download', ['order' => $order->order_id, 'token' => $order->access_token, 'inline' => 1])
                : null,
            'download_url' => $canShare
                ? route('paper.download', ['order' => $order->order_id, 'token' => $order->access_token, 'dl' => 1])
                : null,
            'invoice_url' => $invoiceUrl,
            'invoice_inline_url' => $invoiceInlineUrl,
        ];
    }

    /**
     * Generate a short, human-readable CSPRNG Order ID (40 bits entropy: 8V-XXXX-XXXX).
     */
    protected function generateOrderId(): string
    {
        $alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

        do {
            $part1 = '';
            $part2 = '';
            for ($i = 0; $i < 4; $i++) {
                $part1 .= $alphabet[random_int(0, 31)];
                $part2 .= $alphabet[random_int(0, 31)];
            }
            $orderId = '8V-' . $part1 . '-' . $part2;
        } while (PaperOrder::where('order_id', $orderId)->exists());

        return $orderId;
    }
}
