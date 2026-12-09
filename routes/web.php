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
        "Sitemap: {$baseUrl}/sitemap.xml",
        '',
    ]);

    return response($content, 200, ['Content-Type' => 'text/plain; charset=UTF-8']);
});

Route::get('/api/search', [SearchController::class, 'index']);

// Serve uploaded storage assets reliably even when host symlinks are missing or blocked
Route::get('/storage/{path}', function (string $path) {
    $clean = ltrim(str_replace('\\', '/', $path), '/');
    if ($clean === '' || str_contains($clean, '..')) {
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
            return response()->file($candidate, [
                'Cache-Control' => 'public, max-age=31536000',
            ]);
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
        $profiles = \App\Models\Profile::orderBy('sort_order', 'asc')->get();
        return Inertia::render('About', [
            'profiles' => $profiles->isEmpty() ? collect(\App\Helpers\SeedData::getProfiles()) : $profiles,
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
            $relatedCases = \App\Models\CaseStudy::where('id', '!=', $caseStudy->id)->orderByDesc('id')->take(3)->get();
        } else {
            abort_if(\App\Models\CaseStudy::exists(), 404);
            $seed = collect(\App\Helpers\SeedData::getCaseStudies());
            $caseStudy = $seed->firstWhere('slug', $slug);
            abort_unless($caseStudy, 404);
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
        return Inertia::render('Career', [
            'careers' => $careers->isEmpty() ? collect(\App\Helpers\SeedData::getCareers()) : $careers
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
Route::post('/webhooks/sumopod', [PaymentWebhookController::class, 'handle']);

// Buyer return pages after the payment provider redirect.
Route::get('/payment/success', [PaymentController::class, 'success'])->name('payment.success');
Route::get('/payment/success/{order?}', [PaymentController::class, 'success']);
Route::get('/payment/cancel/{order?}', [PaymentController::class, 'cancel'])->name('payment.cancel');

// Create a SumoPod checkout link for a research paper.
Route::post('/insights/{slug}/checkout', [PaymentController::class, 'checkout'])
    ->middleware('throttle:10,1');

// Look up paid research papers by buyer email (no login required).
Route::post('/papers/library', [PaymentController::class, 'library'])
    ->middleware('throttle:20,1');

// Gated PDF viewer & download for a paid order.
Route::get('/paper/download/{order}', [PaymentController::class, 'download'])->name('paper.download');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
