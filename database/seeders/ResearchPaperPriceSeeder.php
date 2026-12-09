<?php

namespace Database\Seeders;

use App\Models\Insight;
use Illuminate\Database\Seeder;

/**
 * Overrides the research-paper price directly, so a production test can be
 * triggered by a normal deploy (the ResearchPaperSeeder only raises a price
 * below the SumoPod minimum and never lowers an existing one).
 *
 *   php artisan db:seed --class=ResearchPaperPriceSeeder --force
 *
 * Values below are the LIVE test prices. Restore production prices by running
 * the same class with the constants back to their real values, or update the
 * rows from the Filament admin panel.
 */
class ResearchPaperPriceSeeder extends Seeder
{
    /** Test price charged through SumoPod checkout. */
    private const TEST_PRICE_IDR = 1000;

    /** Set to a positive integer to also overwrite the struck-through price, or null to clear it. */
    private const TEST_ORIGINAL_PRICE_IDR = null;

    public function run(): void
    {
        $papers = Insight::where('is_research_paper', true)->get();

        if ($papers->isEmpty()) {
            $this->command?->warn('ResearchPaperPriceSeeder: no research papers found; skipping.');
            return;
        }

        foreach ($papers as $paper) {
            $paper->update([
                'paper_price_idr' => self::TEST_PRICE_IDR,
                'paper_original_price_idr' => self::TEST_ORIGINAL_PRICE_IDR,
            ]);

            $this->command?->info(
                "  Priced paper: {$paper->slug} → Rp " . number_format(self::TEST_PRICE_IDR, 0, ',', '.')
            );
        }
    }
}
