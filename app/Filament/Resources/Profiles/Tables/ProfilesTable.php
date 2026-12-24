<?php

namespace App\Filament\Resources\Profiles\Tables;

use App\Models\Profile;
use Filament\Actions\Action;
use Filament\Actions\BulkAction;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Notifications\Notification;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Collection;

class ProfilesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                ImageColumn::make('image')
                    ->label('Portrait')
                    ->circular()
                    ->getStateUsing(function ($record) {
                        if (!$record->image) return null;
                        $img = ltrim((string) $record->image, '/');
                        return str_starts_with($img, 'images/') ? asset($img) : asset('storage/' . $img);
                    }),
                TextColumn::make('call_name')
                    ->label('Leader Name')
                    ->description(fn ($record) => $record->chinese_name ?: null)
                    ->searchable()
                    ->weight('bold'),
                TextColumn::make('role.en')
                    ->label('Designation')
                    ->limit(40),
                TextColumn::make('expertise.en')
                    ->label('Expertise')
                    ->limit(42)
                    ->toggleable(),
                TextColumn::make('is_archived')
                    ->label('Status')
                    ->badge()
                    ->formatStateUsing(fn ($state): string => $state ? 'Archived' : 'Published')
                    ->color(fn ($state): string => $state ? 'gray' : 'success')
                    ->sortable(),
                TextColumn::make('sort_order')
                    ->label('Order')
                    ->sortable(),
            ])
            ->defaultSort('sort_order')
            ->filters([
                TernaryFilter::make('is_archived')
                    ->label('Status')
                    ->placeholder('All Profiles')
                    ->trueLabel('Archived Only')
                    ->falseLabel('Published Only'),
            ])
            ->recordActions([
                Action::make('archive')
                    ->label('Archive')
                    ->icon('heroicon-o-archive-box-arrow-down')
                    ->color('warning')
                    ->visible(fn (Profile $record): bool => !$record->is_archived)
                    ->requiresConfirmation()
                    ->modalHeading('Archive this profile?')
                    ->modalDescription('This profile will be hidden from the public website (/about) until restored.')
                    ->modalSubmitActionLabel('Yes, Archive')
                    ->action(function (Profile $record): void {
                        $record->update(['is_archived' => true]);
                        Notification::make()
                            ->title('Profile archived')
                            ->body("{$record->call_name} is now hidden from the website.")
                            ->success()
                            ->send();
                    }),
                Action::make('restore')
                    ->label('Restore')
                    ->icon('heroicon-o-arrow-uturn-left')
                    ->color('success')
                    ->visible(fn (Profile $record): bool => (bool) $record->is_archived)
                    ->requiresConfirmation()
                    ->modalHeading('Restore this profile?')
                    ->modalDescription('This profile will appear again on the public website (/about).')
                    ->modalSubmitActionLabel('Yes, Restore')
                    ->action(function (Profile $record): void {
                        $record->update(['is_archived' => false]);
                        Notification::make()
                            ->title('Profile restored')
                            ->body("{$record->call_name} is now visible on the website.")
                            ->success()
                            ->send();
                    }),
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    BulkAction::make('archiveSelected')
                        ->label('Archive selected')
                        ->icon('heroicon-o-archive-box-arrow-down')
                        ->color('warning')
                        ->requiresConfirmation()
                        ->modalHeading('Archive selected profiles?')
                        ->modalDescription('Selected profiles will be hidden from the public website (/about) until restored.')
                        ->action(function (Collection $records): void {
                            $records->each->update(['is_archived' => true]);
                            Notification::make()
                                ->title($records->count() . ' profile(s) archived')
                                ->success()
                                ->send();
                        })
                        ->deselectRecordsAfterCompletion(),
                    BulkAction::make('restoreSelected')
                        ->label('Restore selected')
                        ->icon('heroicon-o-arrow-uturn-left')
                        ->color('success')
                        ->requiresConfirmation()
                        ->modalHeading('Restore selected profiles?')
                        ->modalDescription('Selected profiles will be shown again on the public website (/about).')
                        ->action(function (Collection $records): void {
                            $records->each->update(['is_archived' => false]);
                            Notification::make()
                                ->title($records->count() . ' profile(s) restored')
                                ->success()
                                ->send();
                        })
                        ->deselectRecordsAfterCompletion(),
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
