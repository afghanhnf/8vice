<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('paper_downloads')) {
            return;
        }

        Schema::create('paper_downloads', function (Blueprint $table) {
            $table->id();
            $table->foreignId('paper_order_id')->constrained('paper_orders')->cascadeOnDelete();
            $table->string('ip_address', 45)->nullable();
            $table->string('user_agent', 500)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('paper_downloads');
    }
};
