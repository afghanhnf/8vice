<?php

namespace App\Helpers;

use Symfony\Component\HtmlSanitizer\HtmlSanitizer as SymfonyHtmlSanitizer;
use Symfony\Component\HtmlSanitizer\HtmlSanitizerConfig;

class HtmlSanitizer
{
    private static ?SymfonyHtmlSanitizer $sanitizer = null;

    protected static function instance(): SymfonyHtmlSanitizer
    {
        if (self::$sanitizer !== null) {
            return self::$sanitizer;
        }

        $config = (new HtmlSanitizerConfig())
            ->allowSafeElements()
            ->allowRelativeLinks(true)
            ->allowRelativeMedias(true)
            ->allowLinkSchemes(['http', 'https', 'mailto'])
            ->allowMediaSchemes(['http', 'https'])
            ->allowAttribute('class', ['p', 'div', 'span', 'blockquote', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'figure', 'figcaption', 'a', 'img', 'code', 'pre'])
            ->allowAttribute('id', ['p', 'div', 'span', 'blockquote', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'table', 'section', 'figure'])
            ->dropElement('script')
            ->dropElement('style')
            ->dropElement('iframe')
            ->dropElement('object')
            ->dropElement('embed')
            ->dropElement('form')
            ->dropElement('input')
            ->dropElement('textarea')
            ->dropElement('select')
            ->dropElement('button')
            ->withMaxInputLength(-1);

        self::$sanitizer = new SymfonyHtmlSanitizer($config);

        return self::$sanitizer;
    }

    /**
     * Sanitize rich HTML content using a strict safe-tag allowlist.
     */
    public static function clean(?string $html): string
    {
        if ($html === null || $html === '') {
            return '';
        }

        return self::instance()->sanitize($html);
    }

    /**
     * Recursively sanitize a string or multilingual array / JSON payload.
     */
    public static function cleanTranslatable(mixed $value): mixed
    {
        if ($value === null || $value === '') {
            return $value;
        }

        if (is_array($value)) {
            $out = [];
            foreach ($value as $k => $v) {
                if (is_string($v)) {
                    $out[$k] = str_contains($v, '<') ? self::clean($v) : $v;
                } elseif (is_array($v)) {
                    $out[$k] = self::cleanTranslatable($v);
                } else {
                    $out[$k] = $v;
                }
            }
            return $out;
        }

        if (is_string($value)) {
            $trimmed = trim($value);
            if (str_starts_with($trimmed, '{') && str_ends_with($trimmed, '}')) {
                $decoded = json_decode($trimmed, true);
                if (is_array($decoded)) {
                    return json_encode(self::cleanTranslatable($decoded), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
                }
            }
            return str_contains($value, '<') ? self::clean($value) : $value;
        }

        return $value;
    }

    /**
     * Validate an external HTTP(S) URL or safe app-relative path before rendering links/redirects.
     */
    public static function safeUrl(?string $url, bool $allowRelative = false): ?string
    {
        if ($url === null) {
            return null;
        }

        $clean = trim($url);
        if ($clean === '' || preg_match('/[\x00-\x1F\x7F]/', $clean)) {
            return null;
        }

        if ($allowRelative && str_starts_with($clean, '/') && ! str_starts_with($clean, '//')) {
            return $clean;
        }

        $parts = @parse_url($clean);
        if (! is_array($parts)) {
            return null;
        }

        $scheme = strtolower((string) ($parts['scheme'] ?? ''));
        $host = trim((string) ($parts['host'] ?? ''));
        if (! in_array($scheme, ['http', 'https'], true) || $host === '') {
            return null;
        }

        return $clean;
    }
}
