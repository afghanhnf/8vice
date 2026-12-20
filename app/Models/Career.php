<?php

namespace App\Models;

use App\Helpers\HtmlSanitizer;
use App\Models\Traits\Translatable;
use Illuminate\Database\Eloquent\Model;

class Career extends Model
{
    use Translatable;

    protected $guarded = [];

    protected $casts = [
        'title' => 'array',
        'dept' => 'array',
        'type' => 'array',
        'location' => 'array',
        'reqs' => 'array',
        'description' => 'array',
    ];

    protected static function booted(): void
    {
        static::saving(function (Career $career): void {
            if ($career->reqs !== null) {
                $career->reqs = HtmlSanitizer::cleanTranslatable($career->reqs);
            }
            if ($career->description !== null) {
                $career->description = HtmlSanitizer::cleanTranslatable($career->description);
            }
        });
    }
}
