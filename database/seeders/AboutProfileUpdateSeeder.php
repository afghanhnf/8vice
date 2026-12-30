<?php

namespace Database\Seeders;

use App\Helpers\SeedData;
use App\Models\PageContent;
use App\Models\Profile;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Schema;

class AboutProfileUpdateSeeder extends Seeder
{
    /**
     * Non-destructively update:
     * 1) /about experiencesHeading -> "Professional Experiences" (EN) / "Pengalaman Profesional" (ID)
     * 2) James He, Helda Chandra & Gandhi Priambodho experiences (+ closing summary paragraphs)
     * 3) Keep Christine Susanna Tjhin archived so she stays hidden from /about.
     *    without altering is_archived, sort_order, images, bios, or other profiles.
     *
     * Safe to run on production:
     *   php artisan migrate --force && php artisan db:seed --class=AboutProfileUpdateSeeder --force
     */
    public function run(): void
    {
        // 1. Update page_contents heading for /about without altering other CMS fields
        $aboutContent = PageContent::where('page_code', 'about')->first();
        if ($aboutContent && is_array($aboutContent->content)) {
            $content = $aboutContent->content;
            $content['en']['experiencesHeading'] = 'Professional Experiences';
            $content['id']['experiencesHeading'] = 'Pengalaman Profesional';
            $aboutContent->content = $content;
            $aboutContent->save();
        }

        // 2. Update James He, Helda Chandra & Gandhi Priambodho experiences only
        $hasSummaryCol = Schema::hasColumn('profiles', 'experiences_summary');
        $seedProfiles = collect(SeedData::getProfiles());

        foreach (['James He', 'Helda Chandra', 'Gandhi Priambodho'] as $name) {
            $seed = $seedProfiles->firstWhere('call_name', $name);
            if (! $seed) {
                continue;
            }

            $profile = Profile::where('call_name', $name)->first();
            if (! $profile) {
                continue;
            }

            $profile->experiences = $seed->experiences;
            if ($name === 'James He') {
                if (isset($seed->role)) {
                    $profile->role = $seed->role;
                }
                if (isset($seed->expertise)) {
                    $profile->expertise = $seed->expertise;
                }
            }
            if ($hasSummaryCol && isset($seed->experiences_summary)) {
                $profile->experiences_summary = $seed->experiences_summary;
            }
            $profile->save();
        }

        // 3. Ensure Christine Susanna Tjhin is marked archived (hidden from /about)
        if (Schema::hasColumn('profiles', 'is_archived')) {
            $christine = Profile::where('call_name', 'Christine Susanna Tjhin')->first();
            if ($christine) {
                $christine->is_archived = true;
                $christine->save();
            }
        }
    }
}
