<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\HomeController;
use App\Http\Controllers\SearchController;
use App\Http\Controllers\FormController;
use App\Http\Controllers\SitemapController;
use App\Http\Controllers\AgenticController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\PaymentWebhookController;

// Dynamic Multilingual Sitemaps, Robots.txt & LLMs Agent Discovery
Route::get('/sitemap.xml', [SitemapController::class, 'index']);
Route::get('/sitemap-en.xml', fn() => app(SitemapController::class)->lang('en'));
Route::get('/sitemap-id.xml', fn() => app(SitemapController::class)->lang('id'));
Route::get('/sitemap-cn.xml', fn() => app(SitemapController::class)->lang('cn'));
Route::get('/llms.txt', [AgenticController::class, 'llmsTxt']);
Route::get('/llms-full.txt', [AgenticController::class, 'llmsFullTxt']);
Route::get('/.well-known/ard.json', [AgenticController::class, 'ardJson']);
Route::get('/.well-known/skills/8vice-advisory.md', [AgenticController::class, 'skillAdvisoryMd']);
Route::get('/.well-known/skills/8vice-search.md', [AgenticController::class, 'skillSearchMd']);
Route::get('/robots.txt', function () {
    $baseUrl = SitemapController::getBaseUrl();
    $content = implode("\n", [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin/',
        'Disallow: /login',
        'Disallow: /register',
        'Disallow: /password/',
        'Disallow: /dashboard',
        'Disallow: /profile',
        'Disallow: /api/',
        '',
        "# LLMs Context: {$baseUrl}/llms.txt",
        "Agentmap: {$baseUrl}/.well-known/ard.json",
        "Sitemap: {$baseUrl}/sitemap.xml",
        '',
    ]);

    return response($content, 200, ['Content-Type' => 'text/plain; charset=UTF-8']);
});

Route::get('/api/search', [SearchController::class, 'index'])
    ->middleware('throttle:60,1');

// Serve uploaded public storage assets reliably while blocking private paths & unsafe file types
Route::get('/storage/{path}', function (string $path) {
    $clean = ltrim(str_replace('\\', '/', $path), '/');
    if ($clean === '' || str_contains($clean, '..') || str_contains($clean, "\0")) {
        abort(404);
    }

    if (preg_match('#^(cvs|research-papers)/#i', $clean)) {
        abort(404);
    }

    $ext = strtolower(pathinfo($clean, PATHINFO_EXTENSION));
    $allowedExtensions = ['webp', 'png', 'jpg', 'jpeg', 'gif', 'avif', 'ico', 'woff', 'woff2', 'svg'];
    if (!in_array($ext, $allowedExtensions, true)) {
        abort(404);
    }

    $roots = [storage_path('app/public')];
    if (preg_match('#^(insights|services|case_studies|clients|industries|seo|settings|images|profiles)/#', $clean)) {
        $roots[] = storage_path('app/private');
    }

    foreach ($roots as $root) {
        $base = realpath($root);
        if (!$base) {
            continue;
        }
        $candidate = realpath($base . DIRECTORY_SEPARATOR . $clean);
        if ($candidate && str_starts_with($candidate, $base . DIRECTORY_SEPARATOR) && is_file($candidate)) {
            $headers = [
                'Cache-Control' => 'public, max-age=31536000',
                'X-Content-Type-Options' => 'nosniff',
            ];
            if ($ext === 'svg') {
                $headers['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'; sandbox";
            }

            return response()->file($candidate, $headers);
        }
    }

    abort(404);
})->where('path', '.*');

Route::middleware('throttle:5,1')->group(function () {
    Route::post('/subscribe', [FormController::class, 'subscribe']);
    Route::post('/id/subscribe', [FormController::class, 'subscribe']);
    Route::post('/cn/subscribe', [FormController::class, 'subscribe']);
    Route::post('/contact-submit', [FormController::class, 'contact']);
    Route::post('/id/contact-submit', [FormController::class, 'contact']);
    Route::post('/cn/contact-submit', [FormController::class, 'contact']);
    Route::post('/career-apply', [FormController::class, 'apply']);
    Route::post('/id/career-apply', [FormController::class, 'apply']);
    Route::post('/cn/career-apply', [FormController::class, 'apply']);
    Route::post('/training-request', [FormController::class, 'trainingRequest']);
    Route::post('/id/training-request', [FormController::class, 'trainingRequest']);
    Route::post('/cn/training-request', [FormController::class, 'trainingRequest']);
});

$resolveLangPrefix = function () {
    if (request()->is('id/*') || request()->is('id')) return '/id';
    if (request()->is('cn/*') || request()->is('cn')) return '/cn';
    return '';
};

$pageRoutes = function() use ($resolveLangPrefix) {
    Route::get('/', [HomeController::class, 'index']);
    Route::get('/home-2', [HomeController::class, 'home2']);
    
    Route::get('/about', function () {
        $hasProfilesInDb = \App\Models\Profile::exists();
        $profiles = \App\Models\Profile::active()->orderBy('sort_order', 'asc')->get();
        return Inertia::render('About', [
            'profiles' => $hasProfilesInDb ? $profiles : collect(\App\Helpers\SeedData::getProfiles()),
            'hasProfilesInDb' => $hasProfilesInDb,
            'pageContent' => \App\Models\PageContent::getForLocale('about', app()->getLocale()),
        ]);
    });
    
    Route::get('/services', function () {
        $services = \App\Models\Service::orderBy('sort_order')->get();
        return Inertia::render('Services', [
            'services' => $services->isEmpty() ? collect(\App\Helpers\SeedData::getServices()) : $services,
            'pageContent' => \App\Models\PageContent::getForLocale('services', app()->getLocale()),
        ]);
    });

    Route::get('/services/{slug}', function ($slug) {
        $services = \App\Models\Service::orderBy('sort_order')->get();
        $service = \App\Models\Service::where('slug', $slug)->first();
        if (!$service && \App\Models\Service::exists()) {
            abort(404);
        }
        return Inertia::render('ServiceDetail', [
            'slug' => $slug,
            'service' => $service,
            'services' => $services->isEmpty() ? collect(\App\Helpers\SeedData::getServices()) : $services,
        ]);
    })->where('slug', '[a-z0-9\-]+');

    Route::get('/gateway', function () {
        $services = \App\Models\Service::orderBy('sort_order')->get();
        $industryCoverages = \App\Models\IndustryCoverage::orderBy('sort_order')->get();
        return Inertia::render('Gateway', [
            'services' => $services->isEmpty() ? collect(\App\Helpers\SeedData::getServices()) : $services,
            'industryCoverages' => $industryCoverages->isEmpty() ? collect(\App\Helpers\SeedData::getIndustryCoverages()) : $industryCoverages,
        ]);
    });

    Route::get('/industries', function () {
        $industryCoverages = \App\Models\IndustryCoverage::orderBy('sort_order')->get();
        return Inertia::render('Industries', [
            'industryCoverages' => $industryCoverages->isEmpty() ? collect(\App\Helpers\SeedData::getIndustryCoverages()) : $industryCoverages,
        ]);
    });
    
    Route::get('/consultancy', function () use ($resolveLangPrefix) {
        return redirect($resolveLangPrefix() . '/services/advisory');
    });
    Route::get('/training', function () { 
        $courses = \App\Models\Course::all();
        return Inertia::render('Training', [
            'courses' => $courses->isEmpty() ? collect(\App\Helpers\SeedData::getCourses()) : $courses
        ]); 
    });

    $renderInsightsIndex = function () {
        $insights = \App\Models\Insight::published()->orderBy('id', 'desc')->get();
        return Inertia::render('Article', [
            'insights' => $insights->isEmpty() ? collect(\App\Helpers\SeedData::getInsights()) : $insights,
            'pageContent' => \App\Models\PageContent::getForLocale('insights', app()->getLocale()),
        ]);
    };

    $renderInsightDetail = function ($slug) {
        $allInsights = \App\Models\Insight::published()->orderBy('id', 'desc')->get();
        if ($allInsights->isEmpty()) {
            $allInsights = collect(\App\Helpers\SeedData::getInsights());
        }

        $insight = \App\Models\Insight::published()->bySlug($slug)->first();
        if ($insight) {
            $insight->body = \App\Helpers\HtmlSanitizer::cleanTranslatable($insight->body);
            $relatedInsights = \App\Models\Insight::published()
                ->where('id', '!=', $insight->id)
                ->orderByRaw('cat = ? desc', [$insight->cat])
                ->orderBy('id', 'desc')
                ->take(4)->get();
        } else {
            // Only fall back to bundled sample content while the CMS table is still empty.
            abort_if(\App\Models\Insight::exists(), 404);
            $seed = collect(\App\Helpers\SeedData::getInsights());
            $insight = $seed->firstWhere('slug', $slug);
            abort_unless($insight, 404);
            if (is_object($insight) && isset($insight->body)) {
                $insight->body = \App\Helpers\HtmlSanitizer::cleanTranslatable($insight->body);
            } elseif (is_array($insight) && isset($insight['body'])) {
                $insight['body'] = \App\Helpers\HtmlSanitizer::cleanTranslatable($insight['body']);
            }
            $relatedInsights = $seed->where('slug', '!=', $slug)->take(4)->values();
        }
        return Inertia::render('ArticleDetail', [
            'insight' => $insight,
            'relatedInsights' => $relatedInsights,
            'allInsights' => $allInsights,
        ]);
    };

    Route::get('/insights', $renderInsightsIndex);
    Route::get('/insights-partnerships', $renderInsightsIndex);
    Route::get('/insight', function () use ($resolveLangPrefix) {
        return redirect($resolveLangPrefix() . '/insights');
    });
    Route::get('/article', function () use ($resolveLangPrefix) {
        return redirect($resolveLangPrefix() . '/insights');
    });
    Route::get('/market-intelligence', function () use ($resolveLangPrefix) {
        return redirect($resolveLangPrefix() . '/insights');
    });
    
    Route::get('/insights/{slug}', $renderInsightDetail);
    Route::get('/insights-partnerships/{slug}', $renderInsightDetail);
    Route::get('/article/{slug}', function ($slug) use ($resolveLangPrefix) {
        return redirect($resolveLangPrefix() . "/insights/{$slug}");
    });
    
    Route::get('/client', function () { 
        $clients = \App\Models\Client::all();
        return Inertia::render('Client', [
            'clients' => $clients->isEmpty() ? collect(\App\Helpers\SeedData::getClients()) : $clients
        ]); 
    });
    
    Route::get('/case-study', function () { 
        $caseStudies = \App\Models\CaseStudy::orderByDesc('is_featured')->orderByDesc('id')->get();
        return Inertia::render('CaseStudy', [
            'caseStudies' => $caseStudies->isEmpty() ? collect(\App\Helpers\SeedData::getCaseStudies()) : $caseStudies
        ]); 
    });
    
    Route::get('/case-study/{slug}', function ($slug) { 
        $caseStudy = \App\Models\CaseStudy::bySlug($slug)->first();
        if ($caseStudy) {
            $caseStudy->body = \App\Helpers\HtmlSanitizer::cleanTranslatable($caseStudy->body);
            $relatedCases = \App\Models\CaseStudy::where('id', '!=', $caseStudy->id)->orderByDesc('id')->take(3)->get();
        } else {
            abort_if(\App\Models\CaseStudy::exists(), 404);
            $seed = collect(\App\Helpers\SeedData::getCaseStudies());
            $caseStudy = $seed->firstWhere('slug', $slug);
            abort_unless($caseStudy, 404);
            if (is_object($caseStudy) && isset($caseStudy->body)) {
                $caseStudy->body = \App\Helpers\HtmlSanitizer::cleanTranslatable($caseStudy->body);
            } elseif (is_array($caseStudy) && isset($caseStudy['body'])) {
                $caseStudy['body'] = \App\Helpers\HtmlSanitizer::cleanTranslatable($caseStudy['body']);
            }
            $relatedCases = $seed->where('slug', '!=', $slug)->take(3);
        }
        return Inertia::render('CaseStudyDetail', [
            'caseStudy' => $caseStudy,
            'relatedCases' => $relatedCases
        ]); 
    });
    
    Route::get('/social-impact', function () { return Inertia::render('SocialImpact'); });
    
    Route::get('/career', function () { 
        $careers = \App\Models\Career::all();
        if ($careers->isEmpty()) {
            $careers = collect(\App\Helpers\SeedData::getCareers());
        }
        $careers = $careers->map(function ($career) {
            if (is_object($career)) {
                if (isset($career->reqs)) {
                    $career->reqs = \App\Helpers\HtmlSanitizer::cleanTranslatable($career->reqs);
                }
                if (isset($career->description)) {
                    $career->description = \App\Helpers\HtmlSanitizer::cleanTranslatable($career->description);
                }
            } elseif (is_array($career)) {
                if (isset($career['reqs'])) {
                    $career['reqs'] = \App\Helpers\HtmlSanitizer::cleanTranslatable($career['reqs']);
                }
                if (isset($career['description'])) {
                    $career['description'] = \App\Helpers\HtmlSanitizer::cleanTranslatable($career['description']);
                }
            }
            return $career;
        });
        return Inertia::render('Career', [
            'careers' => $careers
        ]); 
    });
    
    Route::get('/contact', function () {
        return Inertia::render('Contact', [
            'pageContent' => \App\Models\PageContent::getForLocale('contact', app()->getLocale()),
        ]);
    });
};

// Default English Routes
Route::middleware('setLocale:en')->group($pageRoutes);

// Indonesian Routes
Route::prefix('id')->middleware('setLocale:id')->group($pageRoutes);

// Mandarin Chinese Routes
Route::prefix('cn')->middleware('setLocale:cn')->group($pageRoutes);

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

/*
|--------------------------------------------------------------------------
| Research Paper Checkout & SumoPod Payment Gateway
|--------------------------------------------------------------------------
*/

// Server-to-server webhook (CSRF-exempt via bootstrap/app.php).
Route::post('/webhooks/sumopod', [PaymentWebhookController::class, 'handle'])
    ->middleware('throttle:120,1');

// Buyer return pages after the payment provider redirect.
Route::get('/payment/success', [PaymentController::class, 'success'])
    ->middleware('throttle:30,1')
    ->name('payment.success');
Route::get('/payment/success/{order?}', [PaymentController::class, 'success'])
    ->middleware('throttle:30,1');
Route::get('/payment/cancel/{order?}', [PaymentController::class, 'cancel'])
    ->middleware('throttle:30,1')
    ->name('payment.cancel');

// Create a SumoPod checkout link for a research paper.
Route::post('/insights/{slug}/checkout', [PaymentController::class, 'checkout'])
    ->middleware('throttle:10,1');

// Look up paid research papers by verified Order ID (no login required).
Route::post('/papers/library', [PaymentController::class, 'library'])
    ->middleware('throttle:10,1');

// Gated PDF invoice download for an order (token, HMAC signature, or verified session).
Route::get('/payment/invoice/{order}', [PaymentController::class, 'invoice'])
    ->middleware('throttle:30,1')
    ->name('payment.invoice');

// Gated PDF viewer & download for a paid order.
Route::get('/paper/download/{order}', [PaymentController::class, 'download'])
    ->middleware('throttle:30,1')
    ->name('paper.download');

Route::get('/admin/job-applications/{jobApplication}/cv', function (\App\Models\JobApplication $jobApplication) {
    $user = auth()->user();
    abort_unless($user && $user->canAccessPanel(\Filament\Facades\Filament::getDefaultPanel()), 403);

    $raw = ltrim(str_replace('\\', '/', (string) $jobApplication->cv_path), '/');
    abort_if($raw === '' || str_contains($raw, '..') || !str_starts_with($raw, 'cvs/'), 404);

    $disk = \Illuminate\Support\Facades\Storage::disk('local')->exists($raw)
        ? 'local'
        : (\Illuminate\Support\Facades\Storage::disk('public')->exists($raw) ? 'public' : null);
    abort_unless($disk !== null, 404);

    $ext = strtolower(pathinfo($raw, PATHINFO_EXTENSION));
    abort_unless(in_array($ext, ['pdf', 'doc', 'docx'], true), 404);

    $abs = \Illuminate\Support\Facades\Storage::disk($disk)->path($raw);
    $disposition = $ext === 'pdf' ? 'inline' : 'attachment';
    $safeName = (\Illuminate\Support\Str::slug($jobApplication->name ?: 'applicant') ?: 'applicant') . '-cv.' . $ext;

    return response()->file($abs, [
        'Content-Disposition' => $disposition . '; filename="' . $safeName . '"',
        'X-Content-Type-Options' => 'nosniff',
        'Cache-Control' => 'no-store, private',
        'Referrer-Policy' => 'no-referrer',
    ]);
})->middleware('auth')->name('admin.job-applications.cv');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
