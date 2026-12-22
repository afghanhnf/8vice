<?php

namespace Database\Seeders;

use App\Helpers\SeedData;
use App\Models\Client;
use Illuminate\Database\Seeder;

class ClientSeeder extends Seeder
{
    /**
     * Non-destructively seed or update all client partner logos without
     * truncating existing CMS records. Safe to run on production:
     *   php artisan db:seed --class=ClientSeeder --force
     */
    public function run(): void
    {
        foreach (SeedData::getClients() as $client) {
            Client::updateOrCreate(
                ['name' => $client->name],
                [
                    'glyph' => $client->glyph,
                    'image' => $client->image,
                ]
            );
        }
    }
}
