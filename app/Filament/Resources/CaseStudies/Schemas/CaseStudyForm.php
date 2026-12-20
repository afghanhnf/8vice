<?php

namespace App\Filament\Resources\CaseStudies\Schemas;

use Filament\Schemas\Schema;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Tabs;

class CaseStudyForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->columns(1)
            ->components([
                Section::make('Case Study Identity & Cover')
                    ->columnSpanFull()
                    ->columns(2)
                    ->schema([
                        TextInput::make('slug')->required()->maxLength(255),
                        Toggle::make('is_featured')
                            ->label('Featured Case Study (Hero)')
                            ->helperText('Shown as the big hero on the Case Studies page. Only one case should be featured.')
                            ->default(false),
                        FileUpload::make('cover')
                            ->image()
                            ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
                            ->directory('case_studies')
                            ->maxSize(2048)
                            ->columnSpanFull(),
                    ]),

                Section::make('Case Study Content (ID / EN / CN)')
                    ->columnSpanFull()
                    ->columns(1)
                    ->schema([
                        Tabs::make('Tag')
                            ->columnSpanFull()
                            ->tabs([
                                Tabs\Tab::make('ID')->schema([TextInput::make('tag.id')->label('Tag / Category')->maxLength(255)]),
                                Tabs\Tab::make('EN')->schema([TextInput::make('tag.en')->label('Tag / Category')->maxLength(255)]),
                                Tabs\Tab::make('CN')->schema([TextInput::make('tag.cn')->label('Tag / Category')->maxLength(255)]),
                            ]),
                        Tabs::make('Heading')
                            ->columnSpanFull()
                            ->tabs([
                                Tabs\Tab::make('ID')->schema([TextInput::make('h.id')->label('Heading')->required()->maxLength(255)]),
                                Tabs\Tab::make('EN')->schema([TextInput::make('h.en')->label('Heading')->maxLength(255)]),
                                Tabs\Tab::make('CN')->schema([TextInput::make('h.cn')->label('Heading')->maxLength(255)]),
                            ]),
                        Tabs::make('Paragraph')
                            ->columnSpanFull()
                            ->tabs([
                                Tabs\Tab::make('ID')->schema([TextInput::make('p.id')->label('Short Description')->required()->maxLength(1000)]),
                                Tabs\Tab::make('EN')->schema([TextInput::make('p.en')->label('Short Description')->maxLength(1000)]),
                                Tabs\Tab::make('CN')->schema([TextInput::make('p.cn')->label('Short Description')->maxLength(1000)]),
                            ]),
                        Tabs::make('Body')
                            ->columnSpanFull()
                            ->tabs([
                                Tabs\Tab::make('ID')->schema([RichEditor::make('body.id')->label('Full Body Content')->required()]),
                                Tabs\Tab::make('EN')->schema([RichEditor::make('body.en')->label('Full Body Content')]),
                                Tabs\Tab::make('CN')->schema([RichEditor::make('body.cn')->label('Full Body Content')]),
                            ]),
                    ]),

                Section::make('Headline Metrics (Hero Highlights)')
                    ->description('Up to 4 headline numbers showcased on the case study card/hero.')
                    ->columnSpanFull()
                    ->columns(1)
                    ->collapsible()
                    ->schema([
                        Repeater::make('metrics')
                            ->label('Headline metrics (hero)')
                            ->schema([
                                TextInput::make('value')->label('Value (e.g. 6)')->required()->maxLength(20),
                                TextInput::make('unit')->label('Unit (e.g. mo, ×, %)')->maxLength(20),
                                TextInput::make('label_id')->label('[ID] Label')->maxLength(120),
                                TextInput::make('label_en')->label('[EN] Label')->required()->maxLength(120),
                                TextInput::make('label_cn')->label('[CN] Label')->maxLength(120),
                            ])
                            ->columns(5)
                            ->maxItems(4)
                            ->itemLabel(fn (array $state): ?string => isset($state['value']) ? trim(($state['value'] ?? '') . ' ' . ($state['unit'] ?? '') . ' — ' . ($state['label_en'] ?? '')) : null)
                            ->addActionLabel('Add metric')
                            ->reorderableWithButtons()
                            ->defaultItems(0)
                            ->columnSpanFull(),
                    ]),

                Section::make('Engagement Overview (Sidebar)')
                    ->description('Shown in the sidebar of the case study detail page. The sector is taken from the Tag.')
                    ->columnSpanFull()
                    ->columns(1)
                    ->collapsible()
                    ->schema([
                        Tabs::make('Corridor')
                            ->columnSpanFull()
                            ->tabs([
                                Tabs\Tab::make('ID')->schema([TextInput::make('corridor.id')->label('[ID] Geographic Corridor')->maxLength(255)]),
                                Tabs\Tab::make('EN')->schema([TextInput::make('corridor.en')->label('[EN] Geographic Corridor')->maxLength(255)]),
                                Tabs\Tab::make('CN')->schema([TextInput::make('corridor.cn')->label('[CN] Geographic Corridor')->maxLength(255)]),
                            ]),
                        Tabs::make('Capabilities')
                            ->columnSpanFull()
                            ->tabs([
                                Tabs\Tab::make('ID')->schema([Textarea::make('capabilities.id')->label('[ID] Advisory Capabilities')->rows(2)->maxLength(500)]),
                                Tabs\Tab::make('EN')->schema([Textarea::make('capabilities.en')->label('[EN] Advisory Capabilities')->rows(2)->maxLength(500)]),
                                Tabs\Tab::make('CN')->schema([Textarea::make('capabilities.cn')->label('[CN] Advisory Capabilities')->rows(2)->maxLength(500)]),
                            ]),
                    ]),
            ]);
    }
}
