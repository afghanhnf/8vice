<?php

namespace App\Filament\Resources\PaperOrders\Pages;

use App\Filament\Resources\PaperOrders\PaperOrderResource;
use Filament\Resources\Pages\ListRecords;

class ListPaperOrders extends ListRecords
{
    protected static string $resource = PaperOrderResource::class;

    protected function getHeaderActions(): array
    {
        return [];
    }
}
