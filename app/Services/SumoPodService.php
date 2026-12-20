<?php

namespace App\Services;

use App\Models\PaperOrder;
use Illuminate\Http\Client\PendingRequest;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use RuntimeException;

class SumoPodService
{
    /**
     * Create a SumoPod payment link for a pending paper order.
     *
     * @return array{payment_id?: string, payment_link_url?: string, fee?: int, net_amount?: int, expires_at?: string, status?: string}
     */
    public function createPayment(PaperOrder $order, array $options = []): array
    {
        $payload = array_filter([
            'order_id' => $order->order_id,
            'amount' => $order->amount,
            'currency' => $order->currency ?: 'IDR',
            'expires_in_hours' => $options['expires_in_hours'] ?? 24,
            'success_return_url' => $options['success_return_url'] ?? $this->returnUrl('success', $order),
            'cancel_return_url' => $options['cancel_return_url'] ?? $this->returnUrl('cancel', $order),
            'payment_method_type_code' => $options['payment_method_type_code'] ?? $order->payment_method_type_code ?: 'QRIS',
        ], fn ($value) => $value !== null && $value !== '');

        $response = $this->client()->post($this->baseUrl() . '/api/v1/payments', $payload);

        if ($response->failed()) {
            Log::error('SumoPod createPayment failed', [
                'order_id' => $order->order_id,
                'status' => $response->status(),
                'body' => $response->body(),
            ]);
            throw new RuntimeException($this->failureMessage($response->json(), $response->status()));
        }

        $data = $response->json() ?? [];
        if (is_array($data) && !empty($data['payment_link_url'])) {
            $linkParts = @parse_url((string) $data['payment_link_url']);
            if (!is_array($linkParts) || strtolower((string) ($linkParts['scheme'] ?? '')) !== 'https' || empty($linkParts['host'])) {
                Log::error('SumoPod returned non-HTTPS payment_link_url', [
                    'order_id' => $order->order_id,
                    'url' => $data['payment_link_url'],
                ]);
                throw new RuntimeException('Invalid payment link returned by gateway.');
            }
        }

        return is_array($data) ? $data : [];
    }

    /**
     * Compute HMAC signature protecting /payment/success & /payment/cancel return URLs.
     */
    public function receiptSignature(string $kind, PaperOrder $order): string
    {
        $payload = $kind . '|' . $order->order_id . '|' . (string) $order->access_token;

        return hash_hmac('sha256', $payload, (string) config('app.key'));
    }

    /**
     * Verify a webhook signature using the Svix scheme described by SumoPod.
     */
    public function verifySignature(
        string $rawBody,
        ?string $svixId,
        ?string $svixTimestamp,
        ?string $svixSignature
    ): bool {
        $secret = (string) config('services.sumopod.webhook_secret');

        if ($secret === '' || !$svixId || !$svixTimestamp || !$svixSignature) {
            return false;
        }

        // Reject stale/replayed deliveries. Svix recommends a 5-minute window;
        // we allow 10 minutes to absorb clock drift between platforms.
        if (!is_numeric($svixTimestamp)) {
            return false;
        }
        $tolerance = (int) config('services.sumopod.webhook_tolerance', 600);
        if ($tolerance > 0 && abs(now()->getTimestamp() - (int) $svixTimestamp) > $tolerance) {
            return false;
        }

        $secretBytes = base64_decode(str_replace('whsec_', '', $secret), true);
        if ($secretBytes === false) {
            return false;
        }

        $signedContent = $svixId . '.' . $svixTimestamp . '.' . $rawBody;
        $expected = base64_encode(hash_hmac('sha256', $signedContent, $secretBytes, true));

        $matched = false;
        foreach (preg_split('/\s+/', trim($svixSignature)) as $part) {
            $segments = explode(',', $part);
            $signature = $segments[1] ?? null;
            if ($signature && hash_equals($expected, $signature)) {
                $matched = true;
            }
        }

        // Same svix-id must not be processed twice.
        return $matched && $this->claimWebhookId($svixId);
    }

    /**
     * Record a webhook delivery id so a replay of the same signed message fails.
     */
    protected function claimWebhookId(string $svixId): bool
    {
        try {
            return Cache::add('sumopod:webhook:' . $svixId, 1, now()->addMinutes(30));
        } catch (\Throwable $e) {
            // If the cache store is unavailable, do not block legitimate webhooks.
            Log::warning('SumoPod webhook id cache unavailable', ['error' => $e->getMessage()]);
            return true;
        }
    }

    /**
     * Verify the simple shared webhook token (fallback when signatures are unavailable).
     */
    public function verifyToken(?string $token): bool
    {
        $expected = (string) config('services.sumopod.webhook_token');

        return $expected !== '' && is_string($token) && hash_equals($expected, $token);
    }

    protected function client(): PendingRequest
    {
        return Http::withHeaders([
            'X-Api-Key' => (string) config('services.sumopod.api_key'),
            'Accept' => 'application/json',
        ])->acceptJson()->timeout(20)->retry(2, 200, throw: false);
    }

    /**
     * Turn a gateway error response into a message worth showing the buyer.
     */
    protected function failureMessage(mixed $payload, int $status): string
    {
        $error = is_array($payload) ? ($payload['error'] ?? null) : null;

        return is_string($error) && $error !== ''
            ? $error
            : 'Payment gateway rejected the request (HTTP ' . $status . ').';
    }

    protected function baseUrl(): string
    {
        return rtrim((string) config('services.sumopod.base_url'), '/');
    }

    /**
     * Build a public return URL. SumoPod rejects localhost values, so we fall
     * back to the configured public base when APP_URL is a local address.
     */
    protected function returnUrl(string $kind, PaperOrder $order): ?string
    {
        $base = rtrim((string) config('services.sumopod.return_base_url'), '/');

        if ($base === '' || preg_match('#^https?://(localhost|127\.0\.0\.1|\[::1\])#i', $base)) {
            return null; // omit and let SumoPod use its dashboard-configured URL
        }

        return $base . '/payment/' . $kind . '/' . $order->order_id . '?sig=' . $this->receiptSignature($kind, $order);
    }
}
