<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('pembayaran_angsuran', function (Blueprint $table) {
            $table->id();
            $table->foreignId('angsuran_id')->constrained('angsuran')->cascadeOnDelete();
            $table->string('invoice');
            $table->bigInteger('tunai');
            $table->bigInteger('kembalian');
            $table->bigInteger('total_keseluruhan');
            $table->string('metode_pembayaran')->default('cash');
            $table->string('status_pembayaran')->default('paid');
            $table->string('url_pembayaran')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pembayaran_angsuran');
    }
};
