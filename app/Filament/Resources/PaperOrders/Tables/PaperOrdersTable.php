<?php

namespace App\Filament\Resources\PaperOrders\Tables;

use App\Models\PaperOrder;
use Filament\Actions\ViewAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

class PaperOrdersTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->defaultSort('id', 'desc')
            ->columns([
                TextColumn::make('order_id')->label('Order ID')->searchable()->copyable(),
                TextColumn::make('insight.slug')->label('Research Paper')->limit(38)->placeholder('—'),
                TextColumn::make('amount')
                    ->label('Amount')
                    ->formatStateUsing(fn ($state) => 'Rp ' . number_format((int) $state, 0, ',', '.')),
                TextColumn::make('status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'completed' => 'success',
                        'pending' => 'warning',
                        'failed', 'expired' => 'danger',
                        default => 'gray',
                    }),
                TextColumn::make('buyer_name')->label('Buyer')->searchable()->toggleable(),
                TextColumn::make('buyer_email')->label('Email')->searchable()->toggleable(),
                TextColumn::make('payment_method')->label('Method')->toggleable(),
                TextColumn::make('paid_at')->label('Paid At')->dateTime()->placeholder('—')->sortable(),
                TextColumn::make('created_at')->label('Created')->dateTime()->sortable(),
            ])
            ->filters([
                SelectFilter::make('status')->options([
                    'pending' => 'Pending',
                    'completed' => 'Completed',
                    'failed' => 'Failed',
                    'expired' => 'Expired',
                ]),
            ])
            ->recordActions([
                ViewAction::make(),
            ])
            ->bulkActions([]);
    }
}
