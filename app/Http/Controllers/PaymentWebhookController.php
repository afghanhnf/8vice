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
        $hasSignatureHeader = $request->hasHeader('svix-signature');

        $signatureValid = $this->sumopod->verifySignature(
            $rawBody,
            $request->header('svix-id'),
            $request->header('svix-timestamp'),
            $request->header('svix-signature'),
        );

        // Fail closed when a Svix signature header is sent: do not fall back to a shared static token.
        if ($hasSignatureHeader) {
            if (!$signatureValid) {
                Log::warning('SumoPod webhook rejected: invalid Svix signature', [
                    'ip' => $request->ip(),
                ]);
                return response('Invalid signature', 401);
            }
        } else {
            $tokenValid = $this->sumopod->verifyToken($request->header('X-Webhook-Token'));
            if (!$tokenValid) {
                Log::warning('SumoPod webhook rejected: missing/invalid credentials', [
                    'ip' => $request->ip(),
                ]);
                return response('Invalid signature', 401);
            }
        }

        $event = json_decode($rawBody, true);
        if (!is_array($event)) {
            return response('Invalid payload', 400);
        }

        $eventType = $event['event_type'] ?? null;
        $data = is_array($event['data'] ?? null) ? $event['data'] : [];

        Log::info('SumoPod webhook received', [
            'event_type' => $eventType,
            'order_id' => $data['order_id'] ?? null,
            'via' => $signatureValid ? 'signature' : 'token',
        ]);

        if ($eventType === 'payment.test') {
            return response()->noContent();
        }

        $outcome = DB::transaction(function () use ($eventType, $data, $event) {
            $order = $this->resolveOrderForUpdate($data);
            if (!$order) {
                Log::warning('SumoPod webhook: order not found', ['data' => $data]);
                return ['status' => 204];
            }

            if (!empty($data['order_id']) && !empty($data['payment_id']) && !empty($order->payment_id)) {
                if ((string) $order->payment_id !== (string) $data['payment_id']) {
                    Log::warning('SumoPod webhook payment_id mismatch', [
                        'order_id' => $order->order_id,
                        'expected_payment_id' => $order->payment_id,
                        'received_payment_id' => $data['payment_id'],
                    ]);
                    return ['status' => 422, 'body' => 'Payment ID mismatch'];
                }
            }

            // A paid order must never be downgraded by a replayed or out-of-order event.
            if ($order->isPaid() && $eventType !== 'payment.completed') {
                Log::info('SumoPod webhook ignored: order already paid', [
                    'order_id' => $order->order_id,
                    'event_type' => $eventType,
                ]);
                return ['status' => 204];
            }

            if ($eventType === 'payment.completed') {
                if (isset($data['amount']) && (int) $data['amount'] !== (int) $order->amount) {
                    Log::error('SumoPod webhook amount mismatch', [
                        'order_id' => $order->order_id,
                        'expected' => $order->amount,
                        'received' => $data['amount'],
                    ]);
                    return ['status' => 422, 'body' => 'Amount mismatch'];
                }

                if (!empty($data['currency']) && strtoupper((string) $data['currency']) !== strtoupper((string) ($order->currency ?: 'IDR'))) {
                    Log::error('SumoPod webhook currency mismatch', [
                        'order_id' => $order->order_id,
                        'expected' => $order->currency,
                        'received' => $data['currency'],
                    ]);
                    return ['status' => 422, 'body' => 'Currency mismatch'];
                }
            }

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

            return ['status' => 204];
        });

        if ($outcome['status'] === 204) {
            return response()->noContent();
        }

        return response($outcome['body'] ?? 'Rejected', $outcome['status']);
    }

    protected function resolveOrderForUpdate(array $data): ?PaperOrder
    {
        if (!empty($data['order_id'])) {
            $order = PaperOrder::where('order_id', $data['order_id'])->lockForUpdate()->first();
            if ($order) {
                return $order;
            }
        }

        if (!empty($data['payment_id'])) {
            return PaperOrder::where('payment_id', $data['payment_id'])->lockForUpdate()->first();
        }

        return null;
    }
}
