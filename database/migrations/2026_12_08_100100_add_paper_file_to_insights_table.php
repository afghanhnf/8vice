<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('insights', function (Blueprint $table) {
            if (!Schema::hasColumn('insights', 'paper_file_path')) {
                $table->string('paper_file_path', 500)->nullable()->after('paper_cta_label');
            }
            if (!Schema::hasColumn('insights', 'paper_mime')) {
                $table->string('paper_mime', 100)->nullable()->after('paper_file_path');
            }
        });
    }

    public function down(): void
    {
        Schema::table('insights', function (Blueprint $table) {
            foreach (['paper_mime', 'paper_file_path'] as $col) {
                if (Schema::hasColumn('insights', $col)) {
                    $table->dropColumn($col);
                }
            }
        });
    }
};
