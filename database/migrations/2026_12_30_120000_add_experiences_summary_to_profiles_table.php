<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('profiles', 'experiences_summary')) {
            Schema::table('profiles', function (Blueprint $table) {
                $table->json('experiences_summary')->nullable()->after('experiences');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('profiles', 'experiences_summary')) {
            Schema::table('profiles', function (Blueprint $table) {
                $table->dropColumn('experiences_summary');
            });
        }
    }
};
