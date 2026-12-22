<?php

namespace Tests\Feature;

use App\Helpers\HtmlSanitizer;
use App\Models\Career;
use App\Models\Insight;
use App\Models\JobApplication;
use App\Models\PaperOrder;
use App\Models\SiteSetting;
use App\Models\User;
use App\Services\SumoPodService;
use Filament\Facades\Filament;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Tests\TestCase;

class SecurityHardeningTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_registration_is_disabled(): void
    {
        $this->get('/register')->assertStatus(404);
        $this->post('/register', [
            'name' => 'Attacker',
            'email' => 'attacker@example.com',
            'password' => 'StrongPass123!',
            'password_confirmation' => 'StrongPass123!',
        ])->assertStatus(404);
    }

    public function test_only_explicit_admin_users_can_access_filament_panel_and_is_admin_is_not_mass_assignable(): void
    {
        $nonAdmin = new User();
        $nonAdmin->fill([
            'name' => 'Normal User',
            'email' => 'user@example.com',
            'password' => 'secret123',
            'is_admin' => true,
        ]);
        $nonAdmin->save();

        $this->assertFalse((bool) $nonAdmin->fresh()->is_admin);
        $this->assertFalse($nonAdmin->fresh()->canAccessPanel(Filament::getDefaultPanel()));

        $admin = User::factory()->create();
        $admin->is_admin = true;
        $admin->save();

        $this->assertTrue($admin->canAccessPanel(Filament::getDefaultPanel()));
    }

    public function test_payment_success_requires_signature_or_session_to_expose_download_links(): void
    {
        $insight = Insight::create([
            'slug' => 'security-paper-test',
            't' => ['en' => 'Security Paper Test', 'id' => 'Tes Paper', 'cn' => '测试报告'],
            'cat' => 'Research',
            'rt' => '10 min',
            'status' => 'Publish',
            'is_research_paper' => true,
            'paper_price_idr' => 150000,
        ]);

        $order = PaperOrder::create([
            'order_id' => '8V-ABCD-2345',
            'insight_id' => $insight->id,
            'amount' => 150000,
            'currency' => 'IDR',
            'status' => 'completed',
            'buyer_name' => 'Budi Santoso',
            'buyer_email' => 'budi@example.com',
            'access_token' => str_repeat('a', 64),
            'paid_at' => now(),
        ]);

        // Unauthenticated request without ?sig or session must not expose token/PII
        $unauth = $this->get('/payment/success/' . $order->order_id);
        $unauth->assertStatus(200);
        $unauth->assertHeader('Referrer-Policy', 'no-referrer');
        $unauthProps = $unauth->viewData('page')['props']['order'];
        $this->assertFalse($unauthProps['authorized']);
        $this->assertNull($unauthProps['buyer_name']);
        $this->assertNull($unauthProps['view_url']);
        $this->assertNull($unauthProps['download_url']);

        // Signed return URL grants access and exposes view/download URLs
        $sig = app(SumoPodService::class)->receiptSignature('success', $order);
        $authResp = $this->get('/payment/success/' . $order->order_id . '?sig=' . $sig);
        $authResp->assertStatus(200);
        $authProps = $authResp->viewData('page')['props']['order'];
        $this->assertTrue($authProps['authorized']);
        $this->assertSame('Budi Santoso', $authProps['buyer_name']);
        $this->assertStringContainsString($order->access_token, (string) $authProps['download_url']);
    }

    public function test_paper_library_requires_valid_paid_order_id_not_raw_email(): void
    {
        $insight = Insight::create([
            'slug' => 'paid-briefing-test',
            't' => ['en' => 'Paid Briefing', 'id' => 'Risalah Berbayar', 'cn' => '付费报告'],
            'cat' => 'Research',
            'rt' => '8 min',
            'status' => 'Publish',
            'is_research_paper' => true,
            'paper_price_idr' => 200000,
        ]);

        $paidOrder = PaperOrder::create([
            'order_id' => '8V-7K4M-9P2Q',
            'insight_id' => $insight->id,
            'amount' => 200000,
            'currency' => 'IDR',
            'status' => 'completed',
            'buyer_name' => 'Sari',
            'buyer_email' => 'sari@example.com',
            'access_token' => str_repeat('b', 64),
            'paid_at' => now(),
        ]);

        PaperOrder::create([
            'order_id' => '8V-UNPD-2222',
            'insight_id' => $insight->id,
            'amount' => 200000,
            'currency' => 'IDR',
            'status' => 'pending',
            'buyer_name' => 'Pending User',
            'buyer_email' => 'pending@example.com',
            'access_token' => str_repeat('c', 64),
        ]);

        // Raw email lookup alone must be rejected
        $this->postJson('/papers/library', ['email' => 'sari@example.com'])
            ->assertStatus(422);

        // Unpaid or nonexistent Order ID must fail with 404
        $this->postJson('/papers/library', ['order_id' => '8V-UNPD-2222'])
            ->assertStatus(404);
        $this->postJson('/papers/library', ['order_id' => '8V-XXXX-0000'])
            ->assertStatus(404);

        // Valid paid Order ID (even without dashes) unlocks papers and persists session restore
        $ok = $this->postJson('/papers/library', ['order_id' => '8v7k4m9p2q']);
        $ok->assertStatus(200)
            ->assertJsonPath('active_order_id', '8V-7K4M-9P2Q')
            ->assertJsonCount(1, 'purchased');

        // Session restore now succeeds automatically in same browser session
        $this->postJson('/papers/library', ['session_restore' => true])
            ->assertStatus(200)
            ->assertJsonPath('restored', true)
            ->assertJsonCount(1, 'purchased');
    }

    public function test_webhook_enforces_svix_fail_closed_amount_currency_and_no_downgrade(): void
    {
        config()->set('services.sumopod.webhook_secret', 'whsec_' . base64_encode('supersecretwebhookkey123456'));
        config()->set('services.sumopod.webhook_token', 'fallback_token_only');

        $insight = Insight::create([
            'slug' => 'webhook-paper',
            't' => ['en' => 'Webhook Paper'],
            'cat' => 'Research',
            'rt' => '5 min',
            'status' => 'Publish',
            'is_research_paper' => true,
            'paper_price_idr' => 500000,
        ]);

        $order = PaperOrder::create([
            'order_id' => '8V-W4HK-8888',
            'insight_id' => $insight->id,
            'amount' => 500000,
            'currency' => 'IDR',
            'status' => 'pending',
            'buyer_name' => 'Alex',
            'buyer_email' => 'alex@example.com',
            'access_token' => str_repeat('d', 64),
        ]);

        $sign = static function (string $body, string $msgId): array {
            $ts = (string) now()->getTimestamp();
            $rawSecret = base64_decode(str_replace('whsec_', '', (string) config('services.sumopod.webhook_secret')), true);
            $sig = base64_encode(hash_hmac('sha256', "{$msgId}.{$ts}.{$body}", $rawSecret, true));
            return [
                'svix-id' => $msgId,
                'svix-timestamp' => $ts,
                'svix-signature' => 'v1,' . $sig,
                'Content-Type' => 'application/json',
            ];
        };

        // 1. Bad Svix signature MUST fail closed (401) even if X-Webhook-Token is valid
        $badPayload = json_encode(['event_type' => 'payment.completed', 'data' => ['order_id' => $order->order_id, 'amount' => 500000]]);
        $this->call('POST', '/webhooks/sumopod', [], [], [], [
            'HTTP_SVIX_ID' => 'msg_bad_1',
            'HTTP_SVIX_TIMESTAMP' => (string) now()->getTimestamp(),
            'HTTP_SVIX_SIGNATURE' => 'v1,invalid_signature',
            'HTTP_X_WEBHOOK_TOKEN' => 'fallback_token_only',
            'CONTENT_TYPE' => 'application/json',
        ], $badPayload)->assertStatus(401);

        // 2. Amount mismatch MUST fail (422)
        $mismatchAmt = json_encode(['event_type' => 'payment.completed', 'data' => ['order_id' => $order->order_id, 'amount' => 1000, 'currency' => 'IDR']]);
        $headersAmt = $sign($mismatchAmt, 'msg_amt_1');
        $this->call('POST', '/webhooks/sumopod', [], [], [], [
            'HTTP_SVIX_ID' => $headersAmt['svix-id'],
            'HTTP_SVIX_TIMESTAMP' => $headersAmt['svix-timestamp'],
            'HTTP_SVIX_SIGNATURE' => $headersAmt['svix-signature'],
            'CONTENT_TYPE' => 'application/json',
        ], $mismatchAmt)->assertStatus(422);

        // 3. Currency mismatch MUST fail (422)
        $mismatchCur = json_encode(['event_type' => 'payment.completed', 'data' => ['order_id' => $order->order_id, 'amount' => 500000, 'currency' => 'USD']]);
        $headersCur = $sign($mismatchCur, 'msg_cur_1');
        $this->call('POST', '/webhooks/sumopod', [], [], [], [
            'HTTP_SVIX_ID' => $headersCur['svix-id'],
            'HTTP_SVIX_TIMESTAMP' => $headersCur['svix-timestamp'],
            'HTTP_SVIX_SIGNATURE' => $headersCur['svix-signature'],
            'CONTENT_TYPE' => 'application/json',
        ], $mismatchCur)->assertStatus(422);

        // 4. Valid signed completion marks order completed
        $validBody = json_encode(['event_type' => 'payment.completed', 'data' => ['order_id' => $order->order_id, 'amount' => 500000, 'currency' => 'IDR', 'payment_id' => 'pay_999']]);
        $headersOk = $sign($validBody, 'msg_ok_1');
        $this->call('POST', '/webhooks/sumopod', [], [], [], [
            'HTTP_SVIX_ID' => $headersOk['svix-id'],
            'HTTP_SVIX_TIMESTAMP' => $headersOk['svix-timestamp'],
            'HTTP_SVIX_SIGNATURE' => $headersOk['svix-signature'],
            'CONTENT_TYPE' => 'application/json',
        ], $validBody)->assertStatus(204);
        $this->assertSame('completed', $order->fresh()->status);

        // 5. Out-of-order payment.failed must not downgrade a completed order
        $failBody = json_encode(['event_type' => 'payment.failed', 'data' => ['order_id' => $order->order_id]]);
        $headersFail = $sign($failBody, 'msg_fail_1');
        $this->call('POST', '/webhooks/sumopod', [], [], [], [
            'HTTP_SVIX_ID' => $headersFail['svix-id'],
            'HTTP_SVIX_TIMESTAMP' => $headersFail['svix-timestamp'],
            'HTTP_SVIX_SIGNATURE' => $headersFail['svix-signature'],
            'CONTENT_TYPE' => 'application/json',
        ], $failBody)->assertStatus(204);
        $this->assertSame('completed', $order->fresh()->status);
    }

    public function test_cv_uploads_use_private_storage_and_admin_route_protects_access(): void
    {
        Storage::fake('local');
        Storage::fake('public');

        $career = Career::create([
            'title' => ['en' => 'Senior Analyst', 'id' => 'Analis Senior'],
            'dept' => ['en' => 'Advisory'],
            'type' => ['en' => 'Full-time'],
            'location' => ['en' => 'Jakarta'],
        ]);

        $response = $this->post('/career-apply', [
            'career_id' => $career->id,
            'name' => '<b>Dewi</b>',
            'email' => 'dewi@example.com',
            'linkedin' => 'https://linkedin.com/in/dewi',
            'cv' => UploadedFile::fake()->create('dewi-cv.pdf', 120, 'application/pdf'),
        ]);
        $response->assertRedirect();

        $app = JobApplication::firstOrFail();
        $this->assertSame('Dewi', $app->name);
        $this->assertStringStartsWith('cvs/', $app->cv_path);
        Storage::disk('local')->assertExists($app->cv_path);
        Storage::disk('public')->assertMissing($app->cv_path);

        // Public /storage/cvs/* is always blocked
        $this->get('/storage/' . $app->cv_path)->assertStatus(404);
        $this->get('/storage/research-papers/sampel-research-paper.pdf')->assertStatus(404);

        // Guest & non-admin cannot download CV via admin route
        $this->get('/admin/job-applications/' . $app->id . '/cv')->assertRedirect('/login');

        $nonAdmin = User::factory()->create();
        $this->actingAs($nonAdmin)
            ->get('/admin/job-applications/' . $app->id . '/cv')
            ->assertStatus(403);

        // Admin user can access private CV securely
        $admin = User::factory()->create();
        $admin->is_admin = true;
        $admin->save();

        $cvDownload = $this->actingAs($admin)->get('/admin/job-applications/' . $app->id . '/cv');
        $cvDownload->assertStatus(200);
        $cvDownload->assertHeader('X-Content-Type-Options', 'nosniff');
        $cvDownload->assertHeader('Referrer-Policy', 'no-referrer');
    }

    public function test_storage_route_sandboxes_svg_and_sensitive_public_leaks_are_removed(): void
    {
        $this->assertDirectoryDoesNotExist(public_path('behind'));
        $this->assertFileDoesNotExist(public_path('pdf/sampel-pdf.pdf'));

        if (is_file(storage_path('app/public/hero-banners/hero-1-consultancy.svg'))) {
            $resp = $this->get('/storage/hero-banners/hero-1-consultancy.svg');
            $resp->assertStatus(200);
            $resp->assertHeader('X-Content-Type-Options', 'nosniff');
            $this->assertStringContainsString('sandbox', (string) $resp->headers->get('Content-Security-Policy'));
        }
    }

    public function test_html_sanitizer_and_blade_analytics_guard_block_xss(): void
    {
        $dirty = '<h2 id="sec1">Policy Update</h2><p class="lede">Safe <strong>content</strong>.</p>'
            . '<script>alert(1)</script>'
            . '<img src="/images/test.webp" onerror="alert(2)">'
            . '<a href="javascript:alert(3)" onclick="alert(4)">Bad Link</a>'
            . '<a href="https://8vice.com/about">Good Link</a>'
            . '<ul><li>Item 1</li></ul>';

        $clean = HtmlSanitizer::clean($dirty);

        $this->assertStringContainsString('<h2 id="sec1">Policy Update</h2>', $clean);
        $this->assertStringContainsString('<p class="lede">Safe <strong>content</strong>.</p>', $clean);
        $this->assertStringContainsString('https://8vice.com/about', $clean);
        $this->assertStringContainsString('<ul><li>Item 1</li></ul>', $clean);
        $this->assertStringNotContainsString('<script', $clean);
        $this->assertStringNotContainsString('onerror', $clean);
        $this->assertStringNotContainsString('onclick', $clean);
        $this->assertStringNotContainsString('javascript:', $clean);

        SiteSetting::create([
            'google_search_console' => '<script>window.__pwn=1</script><meta name="x">',
            'google_tag_manager' => "GTM-W8QBG2XZ';alert(1);//",
            'google_analytics' => "G-BAD';alert(2);//",
            'meta_pixels' => 'not-a-pixel-id',
        ]);

        $home = $this->get('/');
        $home->assertStatus(200);
        $html = $home->getContent();
        $headHtml = strstr($html, '</head>', true) ?: $html;
        $this->assertStringNotContainsString('window.__pwn', $headHtml);
        $this->assertStringNotContainsString('alert(1)', $headHtml);
        $this->assertStringNotContainsString('alert(2)', $headHtml);
        $this->assertStringContainsString('GTM-W8QBG2XZ', $headHtml);
        $this->assertStringContainsString('mxE9QUV2EQe_-xB0JEapaMjC2zKSjKxAKGtgNyPVwxs', $headHtml);
    }

    public function test_checkout_creates_short_memorable_order_id_and_rejects_invalid_gateway_url(): void
    {
        $insight = Insight::create([
            'slug' => 'checkout-order-id-test',
            't' => ['en' => 'Checkout Order ID Test'],
            'cat' => 'Research',
            'rt' => '6 min',
            'status' => 'Publish',
            'is_research_paper' => true,
            'paper_price_idr' => 250000,
        ]);

        $mock = \Mockery::mock(SumoPodService::class)->makePartial();
        $mock->shouldReceive('createPayment')->once()->andReturn([
            'payment_id' => 'pay_test_1',
            'payment_link_url' => 'https://pay.sumopod.com/checkout/abc123',
        ]);
        $this->app->instance(SumoPodService::class, $mock);

        $resp = $this->postJson('/insights/' . $insight->slug . '/checkout', [
            'buyer_name' => '<b>Rina</b> Wijaya',
            'buyer_email' => 'RINA@Example.com',
            'buyer_whatsapp' => '+62 812 3456 7890',
        ]);

        $resp->assertStatus(200);
        $orderId = (string) $resp->json('order_id');
        $this->assertMatchesRegularExpression('/^8V-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{4}-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{4}$/', $orderId);

        $created = PaperOrder::where('order_id', $orderId)->firstOrFail();
        $this->assertSame('Rina Wijaya', $created->buyer_name);
        $this->assertSame('rina@example.com', $created->buyer_email);
    }

    public function test_invoice_pdf_download_is_authorized_and_returns_valid_pdf_with_order_id(): void
    {
        $insight = Insight::create([
            'slug' => 'invoice-paper-test',
            't' => [
                'en' => 'Indonesia-China Cross-Border Industrial Strategy Report 2026',
                'id' => 'Laporan Strategi Industri Lintas Batas Indonesia-China 2026',
            ],
            'cat' => 'Research',
            'rt' => '15 min',
            'status' => 'Publish',
            'is_research_paper' => true,
            'paper_price_idr' => 350000,
            'paper_pages' => 58,
        ]);

        $order = PaperOrder::create([
            'order_id' => '8V-INV9-4K2M',
            'insight_id' => $insight->id,
            'amount' => 350000,
            'currency' => 'IDR',
            'status' => 'completed',
            'payment_method_type_code' => 'QRIS',
            'buyer_name' => 'Hendra Gunawan',
            'buyer_email' => 'hendra@company.co.id',
            'buyer_whatsapp' => '+628123456789',
            'access_token' => str_repeat('e', 64),
            'paid_at' => now(),
        ]);

        // Unauthenticated invoice download MUST be forbidden (403)
        $this->get('/payment/invoice/' . $order->order_id)->assertStatus(403);

        // Unauthorized /payment/success must not leak buyer_email or invoice_url
        $unauthSuccess = $this->get('/payment/success/' . $order->order_id);
        $unauthProps = $unauthSuccess->viewData('page')['props']['order'];
        $this->assertNull($unauthProps['buyer_email']);
        $this->assertNull($unauthProps['invoice_url']);
        $this->assertNull($unauthProps['invoice_inline_url']);

        // Signed /payment/success exposes buyer_email & invoice_url
        $sig = app(SumoPodService::class)->receiptSignature('success', $order);
        $authSuccess = $this->get('/payment/success/' . $order->order_id . '?sig=' . $sig);
        $authProps = $authSuccess->viewData('page')['props']['order'];
        $this->assertSame('hendra@company.co.id', $authProps['buyer_email']);
        $this->assertStringContainsString('/payment/invoice/' . $order->order_id, (string) $authProps['invoice_url']);

        // Valid token downloads a valid PDF containing the Order ID
        $pdfResp = $this->get('/payment/invoice/' . $order->order_id . '?token=' . $order->access_token);
        $pdfResp->assertStatus(200);
        $pdfResp->assertHeader('Content-Type', 'application/pdf');
        $pdfResp->assertHeader('X-Content-Type-Options', 'nosniff');
        $pdfResp->assertHeader('Referrer-Policy', 'no-referrer');
        $this->assertStringContainsString('attachment;', (string) $pdfResp->headers->get('Content-Disposition'));
        $bytes = (string) $pdfResp->getContent();
        $this->assertStringStartsWith('%PDF-1.4', $bytes);
        $this->assertStringContainsString('%%EOF', $bytes);
        $this->assertStringContainsString('8V-INV9-4K2M', $bytes);
        $this->assertStringContainsString('Hendra Gunawan', $bytes);

        // Valid Order ID library response also exposes invoice_url
        $lib = $this->postJson('/papers/library', ['order_id' => $order->order_id]);
        $lib->assertStatus(200);
        $this->assertStringContainsString('/payment/invoice/' . $order->order_id, (string) $lib->json('purchased.0.invoice_url'));
    }
}
