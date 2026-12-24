<?php

namespace App\Filament\Resources\Profiles\Pages;

use App\Filament\Resources\Profiles\ProfileResource;
use Filament\Actions\Action;
use Filament\Actions\DeleteAction;
use Filament\Notifications\Notification;
use Filament\Resources\Pages\EditRecord;

class EditProfile extends EditRecord
{
    protected static string $resource = ProfileResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Action::make('archive')
                ->label('Archive')
                ->icon('heroicon-o-archive-box-arrow-down')
                ->color('warning')
                ->visible(fn (): bool => !$this->record->is_archived)
                ->requiresConfirmation()
                ->modalHeading('Archive this profile?')
                ->modalDescription('This profile will be hidden from the public website (/about) until restored.')
                ->action(function (): void {
                    $this->record->update(['is_archived' => true]);
                    $this->refreshFormData(['is_archived']);
                    Notification::make()
                        ->title('Profile archived')
                        ->success()
                        ->send();
                }),
            Action::make('restore')
                ->label('Restore')
                ->icon('heroicon-o-arrow-uturn-left')
                ->color('success')
                ->visible(fn (): bool => (bool) $this->record->is_archived)
                ->requiresConfirmation()
                ->modalHeading('Restore this profile?')
                ->modalDescription('This profile will appear again on the public website (/about).')
                ->action(function (): void {
                    $this->record->update(['is_archived' => false]);
                    $this->refreshFormData(['is_archived']);
                    Notification::make()
                        ->title('Profile restored')
                        ->success()
                        ->send();
                }),
            DeleteAction::make(),
        ];
    }
    protected function getRedirectUrl(): string
    {
        return $this->getResource()::getUrl('index');
    }
}

