<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('paper_orders')) {
            return;
        }

        Schema::create('paper_orders', function (Blueprint $table) {
            $table->id();
            $table->string('order_id')->unique();
            $table->foreignId('insight_id')->nullable()->constrained('insights')->nullOnDelete();
            $table->unsignedBigInteger('amount');
            $table->unsignedBigInteger('fee')->nullable();
            $table->unsignedBigInteger('net_amount')->nullable();
            $table->string('currency', 3)->default('IDR');
            $table->string('status')->default('pending')->index();
            $table->string('payment_method_type_code')->nullable();
            $table->string('payment_method')->nullable();
            $table->string('payment_id')->nullable()->index();
            $table->string('payment_link_url', 500)->nullable();
            $table->string('buyer_name')->nullable();
            $table->string('buyer_email')->nullable();
            $table->string('buyer_whatsapp')->nullable();
            $table->string('access_token', 64)->unique();
            $table->timestamp('paid_at')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->json('raw_payload')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('paper_orders');
    }
};
