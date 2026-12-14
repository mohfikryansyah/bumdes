<?php

use App\Http\Controllers\AkunBankController;
use App\Http\Controllers\NasabahController;
use App\Http\Controllers\PengaturanAplikasiController;
use App\Http\Controllers\PengaturanPembayaranController;
use App\Http\Controllers\PinjamanController;
use App\Http\Controllers\PostController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'landing/index')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'menu-sidebar/dashboard/dashboard')->name('dashboard');

    Route::resource('posts', PostController::class)
        ->middlewareFor(['index', 'show'], 'permission:nasabah-create')
        ->middlewareFor(['create', 'store'], 'permission:nasabah-create')
        ->middlewareFor(['edit', 'update'], 'permission:nasabah-update')
        ->middlewareFor(['destroy'], 'permission:nasabah-delete');
    Route::resource('nasabah', NasabahController::class)
        ->middlewareFor('index', 'permission:nasabah-access');
    Route::resource('pengajuan-pinjaman', PinjamanController::class)
        ->middlewareFor('index', 'permission:nasabah-access|nasabah-create');

    Route::get('/pengaturan/pembayaran', [PengaturanPembayaranController::class, 'edit'])->name('pengaturan-pembayaran.edit');
    Route::put('/pengaturan/pembayaran', [PengaturanPembayaranController::class, 'update'])->name('pengaturan-pembayaran.update');

    Route::resource('/pengaturan/akun-bank', AkunBankController::class);

    Route::get('/pengaturan/aplikasi', [PengaturanAplikasiController::class, 'edit'])->name('pengaturan-aplikasi.edit');
    Route::put('/pengaturan/aplikasi', [PengaturanAplikasiController::class, 'update'])->name('pengaturan-aplikasi.update');
});

require __DIR__ . '/settings.php';
require __DIR__ . '/api.php';
