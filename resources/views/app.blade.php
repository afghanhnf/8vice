<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        @php
            try {
                $dbSiteSettings = \App\Models\SiteSetting::first();
            } catch (\Throwable $e) {
                $dbSiteSettings = null;
            }
            $seedSettings = \App\Helpers\SeedData::getSiteSettings();
            $settings = $dbSiteSettings
                ?: (isset($page['props']['siteSettings']) ? (object) $page['props']['siteSettings'] : $seedSettings);
            $seoMeta = \App\Helpers\SeoResolver::resolve($page ?? []);

            $rawGaId = trim((string) ($settings->google_analytics ?? ''));
            $gaId = ($rawGaId !== '' && $rawGaId !== 'G-1234567890' && preg_match('/^G-[A-Z0-9]{4,20}$/i', $rawGaId))
                ? strtoupper($rawGaId)
                : null;

            $rawGtmId = trim((string) ($settings->google_tag_manager ?? ''));
            $gtmId = ($rawGtmId !== '' && $rawGtmId !== 'GTM-XXXXXXX' && preg_match('/^(?:GTM|G)-[A-Z0-9]{4,20}$/i', $rawGtmId))
                ? strtoupper($rawGtmId)
                : 'GTM-W8QBG2XZ';

            $rawPixelId = trim((string) ($settings->meta_pixels ?? ''));
            $pixelId = ($rawPixelId !== '' && $rawPixelId !== '123456789012345' && preg_match('/^\d{5,25}$/', $rawPixelId))
                ? $rawPixelId
                : null;

            $rawGscTag = trim((string) ($settings->google_search_console ?? ''));
            $gscToken = 'mxE9QUV2EQe_-xB0JEapaMjC2zKSjKxAKGtgNyPVwxs';
            if ($rawGscTag !== '' && !str_contains($rawGscTag, '1234567890')) {
                if (preg_match('/content\s*=\s*["\']([A-Za-z0-9_\-]{10,120})["\']/i', $rawGscTag, $gscMatch)) {
                    $gscToken = $gscMatch[1];
                } elseif (preg_match('/^(?:google-site-verification=)?([A-Za-z0-9_\-]{10,120})$/i', $rawGscTag, $gscMatch)) {
                    $gscToken = $gscMatch[1];
                }
            }

            $currentLocale = $page['props']['locale'] ?? app()->getLocale() ?? 'en';
            $isHomeComponent = ($page['component'] ?? '') === 'Home';
            $inlineStylesCss = is_file(public_path('css/styles.min.css'))
                ? file_get_contents(public_path('css/styles.min.css'))
                : '';
        @endphp

        <link rel="alternate" type="text/markdown" title="LLMs Context" href="{{ url('/llms.txt') }}" />
        <link rel="ard" type="application/json" href="{{ url('/.well-known/ard.json') }}" />

        <meta name="google-site-verification" content="{{ $gscToken }}" />

        <!-- Google tag (gtag.js / GTM) - deferred until interaction or post-load idle -->
        <script>
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          @if($gaId)
          gtag('config', @js($gaId));
          @endif
          (function() {
            var loaded = false;
            var gtmId = @js($gtmId);
            var gaId = @js($gaId);
            var events = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
            function loadTags() {
              if (loaded) return;
              loaded = true;
              events.forEach(function(ev) { window.removeEventListener(ev, loadTags); });
              var gtm = document.createElement('script');
              gtm.async = true;
              gtm.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(gtmId);
              document.head.appendChild(gtm);
              if (gaId) {
                var ga = document.createElement('script');
                ga.async = true;
                ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
                document.head.appendChild(ga);
              }
            }
            events.forEach(function(ev) { window.addEventListener(ev, loadTags, { once: true, passive: true }); });
            window.addEventListener('load', function() {
              setTimeout(function() {
                if ('requestIdleCallback' in window) {
                  window.requestIdleCallback(loadTags, { timeout: 2500 });
                } else {
                  loadTags();
                }
              }, 4500);
            }, { once: true });
          })();
        </script>

        <title inertia>{{ $seoMeta['title'] ?: '8vice | Strategic Advisory & Cross-Border Business Gateway' }}</title>
        <meta name="application-name" content="8vice">
        <meta name="description" inertia="description" content="{{ $seoMeta['description'] }}">
        <meta name="keywords" inertia="keywords" content="{{ $seoMeta['keywords'] }}">
        <meta name="author" inertia="author" content="8vice Advisory">
        <meta name="robots" inertia="robots" content="{{ $seoMeta['robots'] }}">
        <meta name="googlebot" inertia="googlebot" content="{{ $seoMeta['robots'] }}">

        <link rel="canonical" inertia="canonical" href="{{ $seoMeta['canonical'] }}">
        <link rel="alternate" hreflang="en" inertia="hreflang-en" href="{{ $seoMeta['en_url'] }}">
        <link rel="alternate" hreflang="id" inertia="hreflang-id" href="{{ $seoMeta['id_url'] }}">
        <link rel="alternate" hreflang="zh-CN" inertia="hreflang-cn" href="{{ $seoMeta['cn_url'] }}">
        <link rel="alternate" hreflang="x-default" inertia="hreflang-default" href="{{ $seoMeta['en_url'] }}">

        <meta property="og:site_name" inertia="og:site_name" content="8vice">
        <meta property="og:type" inertia="og:type" content="{{ $seoMeta['og_type'] }}">
        <meta property="og:url" inertia="og:url" content="{{ $seoMeta['current_url'] }}">
        <meta property="og:title" inertia="og:title" content="{{ $seoMeta['title'] }}">
        <meta property="og:description" inertia="og:description" content="{{ $seoMeta['description'] }}">
        <meta property="og:image" inertia="og:image" content="{{ $seoMeta['og_image'] }}">
        <meta property="og:image:secure_url" inertia="og:image:secure_url" content="{{ $seoMeta['og_image'] }}">
        <meta property="og:image:width" content="{{ $seoMeta['og_image_width'] ?? 1024 }}">
        <meta property="og:image:height" content="{{ $seoMeta['og_image_height'] ?? 1024 }}">
        <meta property="og:image:alt" inertia="og:image:alt" content="{{ $seoMeta['title'] }}">
        <meta property="og:locale" inertia="og:locale" content="{{ $seoMeta['og_locale'] }}">
        <meta property="og:locale:alternate" inertia="og:locale:alternate" content="{{ $seoMeta['og_locale_alt'] }}">

        <meta name="twitter:card" inertia="twitter:card" content="summary_large_image">
        <meta name="twitter:site" inertia="twitter:site" content="{{ $seoMeta['twitter_handle'] }}">
        <meta name="twitter:creator" inertia="twitter:creator" content="{{ $seoMeta['twitter_handle'] }}">
        <meta name="twitter:title" inertia="twitter:title" content="{{ $seoMeta['title'] }}">
        <meta name="twitter:description" inertia="twitter:description" content="{{ $seoMeta['description'] }}">
        <meta name="twitter:image" inertia="twitter:image" content="{{ $seoMeta['og_image'] }}">
        <meta name="twitter:image:alt" inertia="twitter:image:alt" content="{{ $seoMeta['title'] }}">

        @php
            $ssrOrigin = rtrim((string) \App\Http\Controllers\SitemapController::getBaseUrl(), '/');
            $ssrSchema = [
                '@context' => 'https://schema.org',
                '@graph' => [
                    [
                        '@type' => 'Organization',
                        '@id' => "{$ssrOrigin}/#organization",
                        'name' => '8vice',
                        'alternateName' => ['8 Vice', '8vice Advisory'],
                        'url' => $ssrOrigin,
                        'logo' => [
                            '@type' => 'ImageObject',
                            'url' => "{$ssrOrigin}/images/profil/8vice-logo.webp",
                            'caption' => '8vice Logo',
                        ],
                        'description' => $seoMeta['description'],
                    ],
                    [
                        '@type' => 'WebSite',
                        '@id' => "{$ssrOrigin}/#website",
                        'url' => $ssrOrigin,
                        'name' => '8vice',
                        'alternateName' => ['8 Vice', '8vice Advisory'],
                        'publisher' => ['@id' => "{$ssrOrigin}/#organization"],
                    ],
                ],
            ];
        @endphp
        <script type="application/ld+json" inertia="jsonld">{!! json_encode($ssrSchema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}</script>

        @if($settings)
            @if($pixelId)
                <script>
                (function() {
                    var pixelId = @js($pixelId);
                    var initPixel = function() {
                        !function(f,b,e,v,n,t,s)
                        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                        n.queue=[];t=b.createElement(e);t.async=!0;
                        t.src=v;s=b.getElementsByTagName(e)[0];
                        s.parentNode.insertBefore(t,s)}(window, document,'script',
                        'https://connect.facebook.net/en_US/fbevents.js');
                        fbq('init', pixelId);
                        fbq('track', 'PageView');
                    };
                    if ('requestIdleCallback' in window) {
                        window.requestIdleCallback(initPixel, { timeout: 2500 });
                    } else {
                        window.addEventListener('load', function() { setTimeout(initPixel, 1200); });
                    }
                })();
                </script>
            @endif
        @endif

        <!-- Favicon Suite -->
        <link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}?v=3" />
        <link rel="icon" type="image/png" sizes="48x48" href="{{ asset('favicon-48x48.png') }}?v=3" />
        <link rel="icon" type="image/png" sizes="32x32" href="{{ asset('favicon-32x32.png') }}?v=3" />
        <link rel="icon" type="image/png" sizes="16x16" href="{{ asset('favicon-16x16.png') }}?v=3" />
        <link rel="apple-touch-icon" sizes="180x180" href="{{ asset('apple-touch-icon.png') }}?v=3" />
        <link rel="shortcut icon" href="{{ asset('favicon.ico') }}?v=3" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        @php
            $googleFontsHref = $isHomeComponent
                ? 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
                : 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
        @endphp
        <link rel="stylesheet" href="{{ $googleFontsHref }}" media="print" onload="this.media='all'" />
        <noscript>
            <link rel="stylesheet" href="{{ $googleFontsHref }}" />
        </noscript>

        @if(!$isHomeComponent && $inlineStylesCss !== '')
            <style id="critical-base-css">{!! $inlineStylesCss !!}</style>
        @elseif($isHomeComponent)
            <style id="critical-base-css">
                @font-face{font-family:"Plus Jakarta Sans Fallback";src:local("Arial"),local("Helvetica Neue");size-adjust:105%;ascent-override:96%;descent-override:24%;line-gap-override:0%}
                :root{--color-ink:#0A0A0A;--color-paper:#FAFAF7;--color-white:#FFFFFF;--color-red:#D62828;--color-red-deep:#A41E20;--color-gold:#C9A961;--color-gray-900:#1A1A1A;--color-gray-600:#525252;--color-gray-400:#A3A3A3;--color-gray-200:#E5E5E5;--color-gray-100:#F5F5F5;--font-display:"Plus Jakarta Sans","Plus Jakarta Sans Fallback",system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif;--font-body:"Plus Jakarta Sans","Plus Jakarta Sans Fallback","Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;--space-3:24px;--space-5:40px;--space-6:48px;--space-12:96px;--container:1280px}
                *,*::before,*::after{box-sizing:border-box}html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}body{margin:0;font-family:var(--font-body);font-size:16px;line-height:1.65;color:var(--color-ink);background:var(--color-paper);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}img,svg{display:block;max-width:100%}a{color:inherit;text-decoration:none}button{font-family:inherit;cursor:pointer}ul{margin:0;padding:0;list-style:none}h1,h2,h3,h4,p{margin:0}
                .container{width:100%;max-width:var(--container);margin-inline:auto;padding-inline:var(--space-5)}.section{padding-block:var(--space-12)}
                .header{position:sticky;top:0;z-index:10030;background:var(--color-ink);border-bottom:1px solid rgba(255,255,255,.06);animation:none}
                .header__inner{max-width:var(--container);margin-inline:auto;padding:0 var(--space-5);height:76px;display:flex;align-items:center;gap:var(--space-6)}
                .logo{display:inline-flex;align-items:center;gap:2px;color:#fff}.logo__img{display:block;height:32px;width:auto}
                .nav{display:flex;align-items:center;gap:4px;margin-left:auto}.nav__item{position:relative}.nav__link{display:inline-flex;align-items:center;gap:6px;color:rgba(255,255,255,.82);font-size:13px;font-weight:500;letter-spacing:0.06em;text-transform:uppercase;padding:10px 16px;position:relative}
                .nav__contact-pill{display:inline-flex;align-items:center;justify-content:center;padding:7px 18px;border-radius:999px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.16);color:rgba(255,255,255,0.92);font-size:13px;font-weight:600;letter-spacing:0.03em;text-transform:uppercase}
                .hamburger{display:none;margin-left:auto;background:none;border:0;color:#fff;padding:8px}
                .drawer{position:fixed;top:0;right:0;bottom:0;width:min(86vw,360px);background:var(--color-ink);z-index:201;padding:24px;transform:translateX(100%);overflow-y:auto;border-left:1px solid rgba(255,255,255,.1)}
                .drawer-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:200;opacity:0;visibility:hidden}
                .header__mobile-actions{display:none;align-items:center;gap:8px;margin-left:auto;flex-shrink:0}
                @media (max-width:1024px){.header__inner{gap:12px!important;height:68px!important}.header .nav{display:none!important}.hamburger{display:inline-flex}.header__mobile-actions{display:inline-flex}}
                @media (max-width:880px){:root{--space-12:64px}}
                @media (max-width:768px){.header__inner{height:62px!important;padding-inline:16px!important}.header .logo__img{height:26px;width:auto}}
                @media (max-width:560px){.container,.header__inner{padding-inline:var(--space-3)}}
            </style>
            <link rel="stylesheet" href="{{ asset('css/styles.min.css') }}" media="print" onload="this.media='all'" />
            <noscript><link rel="stylesheet" href="{{ asset('css/styles.min.css') }}" /></noscript>
        @else
            <link rel="stylesheet" href="{{ asset('css/styles.min.css') }}" />
        @endif

        <style id="critical-hero-css">
            .hg{--mx:0;--my:0;--sy:0;position:relative;overflow:hidden;isolation:isolate;min-height:max(660px,calc(100svh - 112px));background:#0A0A0C;color:#fff;display:flex;justify-content:center}
            .hg-sky{position:absolute;inset:0;z-index:0;background:radial-gradient(ellipse 36% 42% at 16% 96%,rgba(230,57,70,0.10) 0%,transparent 70%),radial-gradient(ellipse 36% 42% at 84% 96%,rgba(230,57,70,0.10) 0%,transparent 70%),radial-gradient(ellipse 80% 60% at 50% 0%,rgba(255,255,255,0.035) 0%,transparent 70%),linear-gradient(180deg,#0A0A0C 0%,#0D0E12 65%,#110E11 100%)}
            .hg-content{position:relative;z-index:8;width:100%;max-width:980px;padding:clamp(72px,12vh,128px) 24px 0;text-align:center}
            .hg-title{margin:0 0 22px;font-family:"Plus Jakarta Sans","Plus Jakarta Sans Fallback",system-ui,sans-serif;font-weight:800;font-size:clamp(30px,5.6vw,84px);line-height:0.98;letter-spacing:-0.01em;text-transform:uppercase;color:#fff;text-shadow:0 6px 40px rgba(0,0,0,0.65)}
            .hg-kicker{margin:0 0 8px;font-size:11.5px;font-weight:600;letter-spacing:0.24em;text-transform:uppercase;color:rgba(255,255,255,0.68)}
            .hg-sub{margin:0 auto;max-width:520px;font-size:14.5px;line-height:1.65;font-weight:400;color:rgba(255,255,255,0.64)}
            @media (max-width:900px){.hg-sub{font-size:13.5px}}
            @media (max-width:560px){.hg{min-height:540px}.hg-content{padding:64px 18px 0}.hg-title{font-size:clamp(28px,8.2vw,42px);line-height:1.05;margin-bottom:16px}.hg-kicker{letter-spacing:0.16em}}
        </style>

        <link rel="stylesheet" href="{{ asset('css/prd-utilities.css') }}" media="print" onload="this.media='all'" />
        <link rel="stylesheet" href="{{ asset('css/pages.min.css') }}" media="print" onload="this.media='all'" />
        <link rel="stylesheet" href="{{ asset('css/m3-motion.css') }}" media="print" onload="this.media='all'" />
        <noscript>
            <link rel="stylesheet" href="{{ asset('css/prd-utilities.css') }}" />
            <link rel="stylesheet" href="{{ asset('css/pages.min.css') }}" />
            <link rel="stylesheet" href="{{ asset('css/m3-motion.css') }}" />
        </noscript>

        @if(str_starts_with($page['component'] ?? '', 'Auth/') || str_starts_with($page['component'] ?? '', 'Profile/') || in_array($page['component'] ?? '', ['Dashboard', 'Welcome']))
            @routes
        @endif
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased" oncontextmenu="return false;">
        @if($isHomeComponent)
            @php
                $heroLines = $currentLocale === 'cn'
                    ? ['通往印尼与中国的', '战略商业门户', '赋能跨境增长']
                    : ($currentLocale === 'id'
                        ? ['Gerbang Strategis', 'Bisnis Anda Menuju', 'Indonesia & Tiongkok']
                        : ['Your Strategic', 'Gateway to', 'Indonesia & China']);
                $heroKicker = $currentLocale === 'cn'
                    ? '连接双边市场 · 驱动实质增长'
                    : ($currentLocale === 'id'
                        ? 'Menghubungkan Pasar. Membuka Pertumbuhan.'
                        : 'Connecting Markets. Enabling Growth.');
                $heroSub = $currentLocale === 'cn'
                    ? '专为往来于印尼与中国之间的企业提供高管级战略咨询与落地支持。'
                    : ($currentLocale === 'id'
                        ? 'Penasihat strategis bagi bisnis yang bergerak di antara Indonesia dan Tiongkok.'
                        : 'Strategic advisory for businesses moving between Indonesia and China.');
            @endphp
            <div id="app" data-page="{{ json_encode($page) }}">
                <header class="header" id="header">
                    <div class="header__inner container">
                        <a href="{{ url('/') }}" class="logo" aria-label="8vice home">
                            <img loading="eager" fetchpriority="high" decoding="async" src="/images/profil/8vice-logo.webp" alt="8vice" class="logo__img" width="100" height="32" />
                        </a>
                    </div>
                </header>
                <main>
                    <section class="hg" data-screen-label="Hero" aria-labelledby="hero-title">
                        <div class="hg-sky" aria-hidden="true"></div>
                        <div class="hg-content">
                            <h1 id="hero-title" class="hg-title">{{ $heroLines[0] }} <br>{{ $heroLines[1] }} <br>{{ $heroLines[2] }}</h1>
                            <p class="hg-kicker">{{ $heroKicker }}</p>
                            <p class="hg-sub">{{ $heroSub }}</p>
                        </div>
                    </section>
                </main>
            </div>
        @else
            @inertia
        @endif
        
        <!-- Anti Inspect Scripts -->
        <script>
            document.onkeydown = function(e) {
                if(e.keyCode == 123) {
                    return false;
                }
                if(e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
                    return false;
                }
                if(e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) {
                    return false;
                }
                if(e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
                    return false;
                }
                if(e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) {
                    return false;
                }
            }
        </script>
    </body>
</html>
