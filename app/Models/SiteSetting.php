<?php

namespace App\Models;

use App\Helpers\HtmlSanitizer;
use App\Models\Traits\Translatable;
use Illuminate\Database\Eloquent\Model;

class SiteSetting extends Model
{
    use Translatable;

    protected $fillable = [
        'hero_banners',
        'instagram_url',
        'linkedin_url',
        'whatsapp_url',
        'youtube_url',
        'address',
        'email',
        'maps_link',
        'google_analytics',
        'google_search_console',
        'google_tag_manager',
        'meta_pixels',
        'macro_stat_value',
        'macro_stat_label',
        'default_meta_title',
        'default_meta_description',
        'default_og_image',
        'site_keywords',
        'twitter_handle',
        'google_map_embed',
        'primary_color',
        'wechat_id',
        'wechat_qr',
        'tagline',
        'privacy_policy',
        'terms_of_service',
        'footer_description',
    ];

    protected $casts = [
        'hero_banners' => 'array',
        'default_meta_title' => 'array',
        'default_meta_description' => 'array',
        'tagline' => 'array',
        'footer_description' => 'array',
        'privacy_policy' => 'array',
        'terms_of_service' => 'array',
    ];

    protected static function booted(): void
    {
        static::saving(function (SiteSetting $setting): void {
            if ($setting->privacy_policy !== null) {
                $setting->privacy_policy = HtmlSanitizer::cleanTranslatable($setting->privacy_policy);
            }
            if ($setting->terms_of_service !== null) {
                $setting->terms_of_service = HtmlSanitizer::cleanTranslatable($setting->terms_of_service);
            }
        });
    }
}
