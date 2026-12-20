<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeadersMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');
        $response->headers->set('X-XSS-Protection', '1; mode=block');
        $response->headers->set('X-Content-Type-Options', 'nosniff');
        $response->headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(self)');

        if ($request->isSecure()) {
            $response->headers->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }

        $isSensitiveRoute = $request->is(
            'payment', 'payment/*',
            'paper/download/*',
            'admin', 'admin/*',
            'login', 'forgot-password', 'reset-password/*',
            'profile', 'profile/*', 'dashboard'
        );

        if ($isSensitiveRoute) {
            $response->headers->set('Referrer-Policy', 'no-referrer');
            $response->headers->set('Cache-Control', 'no-store, private');
        } else {
            $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
            $contentType = (string) $response->headers->get('Content-Type', '');
            if ($request->isMethod('GET') && str_contains($contentType, 'text/html')) {
                $ardUrl = rtrim($request->getSchemeAndHttpHost(), '/') . '/.well-known/ard.json';
                $response->headers->set('Link', "<{$ardUrl}>; rel=\"ard\"", false);
            }
        }

        return $response;
    }
}
