<?php

use App\Http\Controllers\PostController;
use App\Http\Controllers\TestController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'landing/index')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'menu-sidebar/dashboard/dashboard')->name('dashboard');
    Route::resource('posts', PostController::class);
});

Route::middleware(['auth', 'verified', 'role:super-admin|admin'])
    ->prefix('users')
    ->name('users.')
    ->group(function (): void {
        Route::get('create', [UserController::class, 'create'])->name('create');
        Route::post('/', [UserController::class, 'store'])->name('store');
    });

require __DIR__.'/settings.php';
