<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * Temporary: force the live research-paper price to Rp 1.000 so the SumoPod
 * checkout can be tested on production.
 *
 * Runs through `php artisan migrate --force`, which deploy.sh always executes,
 * so it cannot be skipped the way an extra seeder call can. Located after
 * ResearchPaperSeeder's Rp 1.000 floor logic, which never lowers a price.
 *
 * ROLLBACK: restore the real prices by updating the rows from the Filament
 * admin panel, or revert this migration and restore the previous values:
 *   UPDATE insights SET paper_price_idr = 1490000, paper_original_price_idr = 2490000
 *   WHERE is_research_paper = 1;
 */
return new class extends Migration
{
    private const TEST_PRICE_IDR = 1000;

    public function up(): void
    {
        DB::table('insights')
            ->where('is_research_paper', true)
            ->update([
                'paper_price_idr' => self::TEST_PRICE_IDR,
                'paper_original_price_idr' => null,
            ]);
    }

    public function down(): void
    {
        // No-op: real prices are restored from the admin panel or the SQL above.
    }
};
