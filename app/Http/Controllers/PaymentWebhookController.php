<?php

namespace App\Http\Controllers;

use App\Models\PaperOrder;
use App\Services\SumoPodService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class PaymentWebhookController extends Controller
{
    public function __construct(protected SumoPodService $sumopod)
    {
    }

    public function handle(Request $request)
    {
        $rawBody = $request->getContent();

        $signatureValid = $this->sumopod->verifySignature(
            $rawBody,
            $request->header('svix-id'),
            $request->header('svix-timestamp'),
            $request->header('svix-signature'),
        );

        $tokenValid = $this->sumopod->verifyToken($request->header('X-Webhook-Token'));

        if (!$signatureValid && !$tokenValid) {
            Log::warning('SumoPod webhook rejected: invalid signature/token', [
                'ip' => $request->ip(),
                'has_signature' => $request->hasHeader('svix-signature'),
                'has_token' => $request->hasHeader('X-Webhook-Token'),
            ]);
            return response('Invalid signature', 401);
        }

        $event = json_decode($rawBody, true);
        if (!is_array($event)) {
            return response('Invalid payload', 400);
        }

        $eventType = $event['event_type'] ?? null;
        $data = $event['data'] ?? [];

        Log::info('SumoPod webhook received', [
            'event_type' => $eventType,
            'order_id' => $data['order_id'] ?? null,
            'via' => $signatureValid ? 'signature' : 'token',
        ]);

        if ($eventType === 'payment.test') {
            return response()->noContent();
        }

        $order = $this->resolveOrder($data);
        if (!$order) {
            Log::warning('SumoPod webhook: order not found', ['data' => $data]);
            // Acknowledge so SumoPod does not retry an event we can never match.
            return response()->noContent();
        }

        // A paid order must never be downgraded by a replayed or out-of-order event.
        if ($order->isPaid() && $eventType !== 'payment.completed') {
            Log::info('SumoPod webhook ignored: order already paid', [
                'order_id' => $order->order_id,
                'event_type' => $eventType,
            ]);
            return response()->noContent();
        }

        DB::transaction(function () use ($order, $eventType, $data, $event) {
            $updates = [
                'raw_payload' => array_merge($order->raw_payload ?? [], ['webhook' => $event]),
            ];

            match ($eventType) {
                'payment.completed' => $updates = array_merge($updates, [
                    'status' => 'completed',
                    'payment_id' => $data['payment_id'] ?? $order->payment_id,
                    'payment_method' => $data['payment_method'] ?? $order->payment_method,
                    'fee' => $data['fee'] ?? $order->fee,
                    'net_amount' => $data['net_amount'] ?? $order->net_amount,
                    'paid_at' => $order->paid_at ?? now(),
                ]),
                'payment.failed' => $updates['status'] = 'failed',
                'payment.expired' => $updates['status'] = 'expired',
                default => null,
            };

            $order->update($updates);
        });

        return response()->noContent();
    }

    protected function resolveOrder(array $data): ?PaperOrder
    {
        if (!empty($data['order_id'])) {
            $order = PaperOrder::where('order_id', $data['order_id'])->first();
            if ($order) {
                return $order;
            }
        }

        if (!empty($data['payment_id'])) {
            return PaperOrder::where('payment_id', $data['payment_id'])->first();
        }

        return null;
    }
}
