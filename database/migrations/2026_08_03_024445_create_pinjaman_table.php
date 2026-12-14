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
        Schema::create('pinjaman', function (Blueprint $table) {
            $table->id();
            $table->uuid()->unique();
            $table->foreignId('pengajuan_pinjaman_id')->constrained('pengajuan_pinjaman')->cascadeOnDelete();
            $table->string('nomor_pinjaman', 20)->unique();
            $table->date('tanggal_pinjaman');
            $table->decimal('pokok_pinjaman', 15, 2);
            $table->decimal('bunga_pinjaman', 5, 2);
            $table->decimal('total_pinjaman', 15, 2);
            $table->enum('status_pinjaman', ['Belum Lunas', 'Lunas']);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pinjaman');
    }
};
