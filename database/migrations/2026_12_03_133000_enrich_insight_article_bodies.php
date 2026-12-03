<?php

use App\Helpers\InsightContentDefaults;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('insights')) {
            return;
        }

        $bodies = InsightContentDefaults::getBodies();

        foreach ($bodies as $slug => $translations) {
            $row = DB::table('insights')->where('slug', $slug)->first();
            if (! $row) {
                continue;
            }

            $existing = json_decode((string) $row->body, true);
            $existingEn = is_array($existing) ? (string) ($existing['en'] ?? '') : (string) $row->body;

            // Only enrich rows that still have short seeded placeholder bodies
            if (mb_strlen(strip_tags($existingEn)) < 550 || str_contains($existingEn, 'contact the 8vice bilateral advisory desk')) {
                DB::table('insights')
                    ->where('id', $row->id)
                    ->update([
                        'body' => json_encode($translations, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
                        'updated_at' => now(),
                    ]);
            }
        }
    }

    public function down(): void
    {
        // Non-destructive enrichment migration
    }
};
