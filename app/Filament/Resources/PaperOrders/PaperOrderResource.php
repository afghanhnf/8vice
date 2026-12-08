<?php

namespace App\Filament\Resources\PaperOrders;

use App\Filament\Resources\PaperOrders\Pages\ListPaperOrders;
use App\Filament\Resources\PaperOrders\Pages\ViewPaperOrder;
use App\Filament\Resources\PaperOrders\Schemas\PaperOrderInfolist;
use App\Filament\Resources\PaperOrders\Tables\PaperOrdersTable;
use App\Models\PaperOrder;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;

class PaperOrderResource extends Resource
{
    protected static ?string $model = PaperOrder::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedReceiptPercent;
    protected static string|\UnitEnum|null $navigationGroup = 'Insights & Research';

    protected static ?string $navigationLabel = 'Paper Orders';
    protected static ?string $modelLabel = 'Paper Order';
    protected static ?string $pluralModelLabel = 'Paper Orders';
    protected static ?int $navigationSort = 2;

    public static function infolist(Schema $schema): Schema
    {
        return PaperOrderInfolist::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return PaperOrdersTable::configure($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListPaperOrders::route('/'),
            'view' => ViewPaperOrder::route('/{record}'),
        ];
    }
}
