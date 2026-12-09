<?php

namespace App\Http\Controllers;

use App\Models\Insight;
use App\Models\PaperDownload;
use App\Models\PaperOrder;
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
            'buyer_whatsapp' => ['nullable', 'string', 'max:30'],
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
        $normalizedEmail = strtolower(trim((string) $validated['buyer_email']));

        $order = PaperOrder::create([
            'order_id' => $this->generateOrderId(),
            'insight_id' => $paper->id,
            'amount' => $amount,
            'currency' => 'IDR',
            'status' => 'pending',
            'buyer_name' => $validated['buyer_name'],
            'buyer_email' => $normalizedEmail,
            'buyer_whatsapp' => $validated['buyer_whatsapp'] ?? null,
            'access_token' => Str::random(64),
        ]);

        try {
            $payment = $this->sumopod->createPayment($order);
        } catch (RuntimeException $e) {
            $order->update(['status' => 'failed']);
            return response()->json([
                'message' => $e->getMessage() ?: 'Unable to reach the payment gateway. Please try again.',
            ], 502);
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error('Checkout failed', [
                'order_id' => $order->order_id,
                'error' => $e->getMessage(),
            ]);
            $order->update(['status' => 'failed']);
            return response()->json(['message' => 'Unable to reach the payment gateway. Please try again.'], 502);
        }

        if (empty($payment['payment_link_url'])) {
            $order->update(['status' => 'failed', 'raw_payload' => $payment]);
            return response()->json(['message' => 'Payment gateway did not return a checkout link.'], 502);
        }

        $order->update([
            'payment_id' => $payment['payment_id'] ?? null,
            'payment_link_url' => $payment['payment_link_url'],
            'fee' => $payment['fee'] ?? null,
            'net_amount' => $payment['net_amount'] ?? null,
            'expires_at' => $payment['expires_at'] ?? null,
            'raw_payload' => $payment,
        ]);

        return response()->json([
            'payment_link_url' => $payment['payment_link_url'],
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

        return Inertia::render('PaymentSuccess', [
            'order' => $this->orderPayload($paperOrder),
        ]);
    }

    public function cancel(string $order)
    {
        $paperOrder = PaperOrder::with('insight')->where('order_id', $order)->first();

        return Inertia::render('PaymentCancel', [
            'order' => $paperOrder ? $this->orderPayload($paperOrder) : null,
        ]);
    }

    /**
     * Retrieve a buyer's paid research papers and available catalog by email.
     */
    public function library(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => ['required', 'email', 'max:190'],
            'check_only' => ['sometimes', 'boolean'],
        ]);

        if ($validator->fails()) {
            return response()->json(['message' => $validator->errors()->first()], 422);
        }

        $email = strtolower(trim((string) $validator->validated()['email']));
        $paidOrders = PaperOrder::with('insight')
            ->paid()
            ->whereNotNull('buyer_email')
            ->whereRaw('LOWER(TRIM(buyer_email)) = ?', [$email])
            ->orderByDesc('paid_at')
            ->orderByDesc('id')
            ->get()
            ->filter(fn (PaperOrder $order) => $order->insight !== null)
            ->unique('insight_id')
            ->values();

        if ($request->boolean('check_only')) {
            return response()->json([
                'exists' => $paidOrders->isNotEmpty(),
                'count' => $paidOrders->count(),
            ]);
        }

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

        return response()->json([
            'email' => $email,
            'buyer_name' => $paidOrders->first()?->buyer_name ?? '',
            'purchased' => $purchased,
            'catalogue' => $catalogue,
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
                'order' => $this->orderPayload($paperOrder),
            ]);
        }

        if ($isInline) {
            return response()->file($absolutePath, [
                'Content-Type' => $mime,
                'Content-Disposition' => 'inline; filename="' . $slug . '.pdf"',
                'Cache-Control' => 'private, max-age=300',
            ]);
        }

        PaperDownload::create([
            'paper_order_id' => $paperOrder->id,
            'ip_address' => $request->ip(),
            'user_agent' => Str::limit((string) $request->userAgent(), 480),
        ]);

        return response()->download($absolutePath, $slug . '.pdf', [
            'Content-Type' => $mime,
        ]);
    }

    /**
     * Resolve the downloadable PDF for an insight, falling back to the bundled
     * sample PDF on shared hosting deploys if no admin PDF exists on private disk.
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

        foreach ([
            database_path('seeders/assets/sampel-research-paper.pdf'),
            public_path('pdf/sampel-pdf.pdf'),
        ] as $absoluteFallback) {
            if (is_file($absoluteFallback)) {
                return ['source' => 'absolute', 'path' => $absoluteFallback];
            }
        }

        return null;
    }

    protected function orderPayload(PaperOrder $order): array
    {
        $isPaid = $order->isPaid();
        $baseRoute = $isPaid
            ? route('paper.download', ['order' => $order->order_id, 'token' => $order->access_token])
            : null;

        return [
            'order_id' => $order->order_id,
            'status' => $order->status,
            'amount' => $order->amount,
            'currency' => $order->currency,
            'buyer_name' => $order->buyer_name,
            'paid_at' => $order->paid_at?->toIso8601String(),
            'insight_title' => $order->insight?->t,
            'insight_slug' => $order->insight?->slug,
            'insight_cat' => $order->insight?->cat,
            'pages_count' => $order->insight?->paper_pages ?: null,
            'has_file' => $this->resolvePaperFile($order->insight) !== null,
            'view_url' => $baseRoute,
            'inline_url' => $isPaid
                ? route('paper.download', ['order' => $order->order_id, 'token' => $order->access_token, 'inline' => 1])
                : null,
            'download_url' => $isPaid
                ? route('paper.download', ['order' => $order->order_id, 'token' => $order->access_token, 'dl' => 1])
                : null,
        ];
    }

    protected function generateOrderId(): string
    {
        do {
            $orderId = 'INV-' . now()->format('Ymd') . '-' . strtoupper(Str::random(8));
        } while (PaperOrder::where('order_id', $orderId)->exists());

        return $orderId;
    }
}
