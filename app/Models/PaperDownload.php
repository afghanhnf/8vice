<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PaperDownload extends Model
{
    protected $fillable = [
        'paper_order_id',
        'ip_address',
        'user_agent',
    ];

    public function order(): BelongsTo
    {
        return $this->belongsTo(PaperOrder::class, 'paper_order_id');
    }
}
