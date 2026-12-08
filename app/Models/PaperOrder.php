<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PaperOrder extends Model
{
    protected $guarded = [];

    protected $casts = [
        'amount' => 'integer',
        'fee' => 'integer',
        'net_amount' => 'integer',
        'raw_payload' => 'array',
        'paid_at' => 'datetime',
        'expires_at' => 'datetime',
    ];

    public function insight(): BelongsTo
    {
        return $this->belongsTo(Insight::class);
    }

    public function downloads()
    {
        return $this->hasMany(PaperDownload::class);
    }

    public function scopePaid($query)
    {
        return $query->where('status', 'completed');
    }

    public function isPaid(): bool
    {
        return $this->status === 'completed';
    }

    public function getRouteKeyName(): string
    {
        return 'order_id';
    }
}
