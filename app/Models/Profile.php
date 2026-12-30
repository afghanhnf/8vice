<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Traits\Translatable;

class Profile extends Model
{
    use Translatable;

    protected $guarded = [];

    protected $casts = [
        'title' => 'array',
        'role' => 'array',
        'expertise' => 'array',
        'description' => 'array',
        'short_bio' => 'array',
        'experiences' => 'array',
        'experiences_summary' => 'array',
        'focus_tags' => 'array',
        'socials' => 'array',
        'quote_title' => 'array',
        'quote_message' => 'array',
        'is_archived' => 'boolean',
    ];

    public function scopeActive($query)
    {
        return $query->where(function ($q) {
            $q->where('is_archived', false)->orWhereNull('is_archived');
        });
    }

    public function scopeArchived($query)
    {
        return $query->where('is_archived', true);
    }
}
