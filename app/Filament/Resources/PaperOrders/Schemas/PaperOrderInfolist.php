<?php

namespace App\Filament\Resources\PaperOrders\Schemas;

use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class PaperOrderInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Order')
                    ->columns(2)
                    ->schema([
                        TextEntry::make('order_id')->label('Order ID')->copyable(),
                        TextEntry::make('status')->badge()->color(fn (string $state): string => match ($state) {
                            'completed' => 'success',
                            'pending' => 'warning',
                            'failed', 'expired' => 'danger',
                            default => 'gray',
                        }),
                        TextEntry::make('insight.slug')->label('Research Paper')->placeholder('—'),
                        TextEntry::make('amount')->formatStateUsing(fn ($state) => 'Rp ' . number_format((int) $state, 0, ',', '.')),
                        TextEntry::make('fee')->formatStateUsing(fn ($state) => $state ? 'Rp ' . number_format((int) $state, 0, ',', '.') : '—'),
                        TextEntry::make('net_amount')->formatStateUsing(fn ($state) => $state ? 'Rp ' . number_format((int) $state, 0, ',', '.') : '—'),
                        TextEntry::make('payment_method')->placeholder('—'),
                        TextEntry::make('payment_id')->label('Payment ID')->placeholder('—')->copyable(),
                        TextEntry::make('paid_at')->dateTime()->placeholder('—'),
                        TextEntry::make('expires_at')->dateTime()->placeholder('—'),
                    ]),
                Section::make('Buyer')
                    ->columns(3)
                    ->schema([
                        TextEntry::make('buyer_name')->placeholder('—'),
                        TextEntry::make('buyer_email')->placeholder('—'),
                        TextEntry::make('buyer_whatsapp')->label('WhatsApp')->placeholder('—'),
                    ]),
                Section::make('Payment Link')
                    ->schema([
                        TextEntry::make('payment_link_url')
                            ->label('SumoPod Checkout URL')
                            ->url(fn ($state) => \App\Helpers\HtmlSanitizer::safeUrl($state), true)
                            ->placeholder('—'),
                    ]),
            ]);
    }
}
