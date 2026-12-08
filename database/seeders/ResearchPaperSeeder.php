<?php

namespace Database\Seeders;

use App\Models\Insight;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

/**
 * Makes paid research papers ready for the SumoPod checkout without touching
 * admin-managed copy. Safe to run on every deploy (idempotent).
 *
 *   - copies the bundled sample PDF into the private disk when a paper has no file
 *   - ensures a positive price (SumoPod enforces a Rp 1.000 minimum)
 *   - unlocks the paywall flag so the buy button renders
 *
 * Existing non-empty values are preserved, so real uploads and real prices win.
 */
class ResearchPaperSeeder extends Seeder
{
    private const SAMPLE_SOURCE = __DIR__ . '/assets/sampel-research-paper.pdf';
    private const SAMPLE_PATH = 'research-papers/sampel-research-paper.pdf';

    /** SumoPod rejects anything under Rp 1.000. */
    private const MIN_PRICE_IDR = 1000;

    public function run(): void
    {
        $papers = Insight::where('is_research_paper', true)->get();

        if ($papers->isEmpty()) {
            $this->command?->warn('ResearchPaperSeeder: no research papers found; skipping.');
            return;
        }

        $this->ensureSampleFile();

        foreach ($papers as $paper) {
            $updates = [];

            if (empty($paper->paper_file_path) || !Storage::disk('local')->exists($paper->paper_file_path)) {
                if (Storage::disk('local')->exists(self::SAMPLE_PATH)) {
                    $updates['paper_file_path'] = self::SAMPLE_PATH;
                    $updates['paper_mime'] = 'application/pdf';
                }
            }

            if ((int) ($paper->paper_price_idr ?? 0) < self::MIN_PRICE_IDR) {
                $updates['paper_price_idr'] = self::MIN_PRICE_IDR;
            }

            if (!$paper->is_paywall_locked) {
                $updates['is_paywall_locked'] = true;
            }

            if (!empty($updates)) {
                $paper->update($updates);
                $this->command?->info("  Updated paper: {$paper->slug} → " . implode(', ', array_keys($updates)));
            }
        }
    }

    private function ensureSampleFile(): void
    {
        $disk = Storage::disk('local');

        if ($disk->exists(self::SAMPLE_PATH)) {
            return;
        }

        if (is_file(self::SAMPLE_SOURCE)) {
            $disk->put(self::SAMPLE_PATH, file_get_contents(self::SAMPLE_SOURCE));
        } else {
            $this->command?->warn('ResearchPaperSeeder: bundled sample PDF missing; buyers will see "file not available" until an upload is added.');
        }
    }
}
