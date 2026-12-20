<?php

namespace App\Models;

use App\Helpers\HtmlSanitizer;
use App\Models\Traits\Translatable;
use Illuminate\Database\Eloquent\Model;

class Insight extends Model
{
    use Translatable;

    protected $guarded = [];

    protected static function booted(): void
    {
        static::saving(function (Insight $insight): void {
            if ($insight->body !== null) {
                $insight->body = HtmlSanitizer::cleanTranslatable($insight->body);
            }
        });
    }

    protected $casts = [
        't' => 'array',
        'excerpt' => 'array',
        'body' => 'array',
        'tags' => 'array',
        'faqs' => 'array',
        'references' => 'array',
        'is_research_paper' => 'boolean',
        'is_paywall_locked' => 'boolean',
        'paper_pages' => 'integer',
        'paper_price_idr' => 'integer',
        'paper_original_price_idr' => 'integer',
        'paper_badge' => 'array',
        'paper_includes' => 'array',
        'paper_cta_label' => 'array',
    ];

    /**
     * Articles visible on the public site (status Publish / legacy rows without a status).
     */
    public function scopePublished($query)
    {
        return $query->where(function ($q) {
            $q->whereIn('status', ['Publish', 'published'])->orWhereNull('status');
        });
    }

    /**
     * Research papers only.
     */
    public function scopeResearchPapers($query)
    {
        return $query->published()->where('is_research_paper', true);
    }

    /**
     * Find a published article by slug (numeric ids are accepted too, for legacy links).
     */
    public function scopeBySlug($query, $slug)
    {
        return $query->where(function ($q) use ($slug) {
            $q->where('slug', $slug);
            if (is_numeric($slug)) {
                $q->orWhere('id', $slug);
            }
        });
    }
}
