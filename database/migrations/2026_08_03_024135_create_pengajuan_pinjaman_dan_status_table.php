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
        Schema::create('pengajuan_pinjaman', function (Blueprint $table) {
            $table->id();
            $table->uuid()->unique();
            $table->foreignId('nasabah_id')->constrained('nasabah')->cascadeOnDelete();
            $table->date('tanggal_pengajuan');
            $table->decimal('jumlah_pinjaman', 15, 2);
            $table->integer('tenor');
            $table->string('tujuan');
            $table->timestamps();
        });

        Schema::create('status_pengajuan', function (Blueprint $table) {
            $table->id();
            $table->uuid()->unique();
            $table->foreignId('pengajuan_pinjaman_id')->constrained('pengajuan_pinjaman')->cascadeOnDelete();
            $table->string('status', 50)->default('pending');
            $table->string('keterangan')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pengajuan_pinjaman');
        Schema::dropIfExists('status_pengajuan');
    }
};
