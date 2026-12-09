<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;

/**
 * Ensures paid research papers have a working PDF attached on the private
 * local disk during `php artisan migrate --force` (including manual cPanel
 * deploys that skip deploy.sh seeders), without overwriting real admin uploads.
 */
return new class extends Migration
{
    private const SAMPLE_PATH = 'research-papers/sampel-research-paper.pdf';

    public function up(): void
    {
        if (! Schema::hasTable('insights') || ! Schema::hasColumn('insights', 'paper_file_path')) {
            return;
        }

        $disk = Storage::disk('local');

        if (! $disk->exists(self::SAMPLE_PATH)) {
            $source = collect([
                database_path('seeders/assets/sampel-research-paper.pdf'),
                public_path('pdf/sampel-pdf.pdf'),
            ])->first(fn (string $candidate) => is_file($candidate));

            if ($source) {
                $disk->put(self::SAMPLE_PATH, file_get_contents($source));
            }
        }

        if (! $disk->exists(self::SAMPLE_PATH)) {
            return;
        }

        $papers = DB::table('insights')
            ->where('is_research_paper', true)
            ->get(['id', 'paper_file_path']);

        foreach ($papers as $paper) {
            $currentPath = (string) ($paper->paper_file_path ?? '');
            if ($currentPath === '' || ! $disk->exists($currentPath)) {
                DB::table('insights')
                    ->where('id', $paper->id)
                    ->update([
                        'paper_file_path' => self::SAMPLE_PATH,
                        'paper_mime' => 'application/pdf',
                        'updated_at' => now(),
                    ]);
            }
        }
    }

    public function down(): void
    {
        // Non-destructive: keep attached PDF paths intact.
    }
};
