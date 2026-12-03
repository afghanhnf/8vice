<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('page_contents')) {
            return;
        }

        $row = DB::table('page_contents')->where('slug', 'insights')->first();
        if (! $row) {
            return;
        }

        $content = json_decode((string) $row->content, true);
        if (! is_array($content)) {
            return;
        }

        $replacements = [
            'en' => [
                'chinaResearchLockedPill' => '🔒 COMING SOON · UNDER DEVELOPMENT',
                'chinaResearchPriceLabel' => 'Access Status:',
                'chinaResearchCtaLocked' => 'Coming Soon · Access Paper',
            ],
            'id' => [
                'chinaResearchLockedPill' => '🔒 SEGERA HADIR · DALAM PENGEMBANGAN',
                'chinaResearchPriceLabel' => 'Status Akses:',
                'chinaResearchCtaLocked' => 'Akan Segera Hadir · Akses Riset',
            ],
            'cn' => [
                'chinaResearchLockedPill' => '🔒 即将上线 · 功能开发中',
                'chinaResearchPriceLabel' => '访问状态：',
                'chinaResearchCtaLocked' => '即将上线 · 查看详情',
            ],
        ];

        $dirty = false;
        foreach ($replacements as $lang => $fields) {
            if (! isset($content[$lang]) || ! is_array($content[$lang])) {
                continue;
            }
            foreach ($fields as $key => $val) {
                $content[$lang][$key] = $val;
                $dirty = true;
            }
        }

        if ($dirty) {
            DB::table('page_contents')
                ->where('id', $row->id)
                ->update([
                    'content' => json_encode($content, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
                    'updated_at' => now(),
                ]);
        }
    }

    public function down(): void
    {
        // Reversible only manually via Filament or PageContentSeeder
    }
};
