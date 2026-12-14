<?php

namespace Database\Seeders;

use App\Models\PengaturanPembayaran as ModelsPengaturanPembayaran;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PengaturanPembayaran extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        ModelsPengaturanPembayaran::firstOrCreate([], [
            'default_gateway' => 'cash',
            'midtrans_enabled' => false,
        ]);
    }
}
