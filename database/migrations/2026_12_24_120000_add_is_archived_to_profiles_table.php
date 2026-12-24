<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('profiles', 'is_archived')) {
            Schema::table('profiles', function (Blueprint $table) {
                $table->boolean('is_archived')->default(false)->after('sort_order');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('profiles', 'is_archived')) {
            Schema::table('profiles', function (Blueprint $table) {
                $table->dropColumn('is_archived');
            });
        }
    }
};
