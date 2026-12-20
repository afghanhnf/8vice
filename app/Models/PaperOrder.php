<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PaperOrder extends Model
{
    protected $fillable = [
        'order_id',
        'insight_id',
        'amount',
        'fee',
        'net_amount',
        'currency',
        'status',
        'payment_method_type_code',
        'payment_method',
        'payment_id',
        'payment_link_url',
        'buyer_name',
        'buyer_email',
        'buyer_whatsapp',
        'access_token',
        'paid_at',
        'expires_at',
        'raw_payload',
    ];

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
