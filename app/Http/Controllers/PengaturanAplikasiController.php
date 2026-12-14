<?php

namespace App\Http\Controllers;

use App\Actions\PengaturanAplikasi\UpdatePengaturanAplikasiAction;
use App\Enums\Page;
use App\Http\Requests\PengaturanAplikasi\UpdatePengaturanAplikasiRequest;
use App\Models\PengaturanAplikasi;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PengaturanAplikasiController extends Controller
{
    /**
     * Show the form for editing the specified resource.
     */
    public function edit()
    {
        $pengaturanAplikasi = PengaturanAplikasi::firstOrCreate([], [
            'nama' => 'Bumdes Kami',
        ]);

        return Inertia::render(Page::PengaturanAplikasiPAGES, [
            'pengaturanAplikasi' => $pengaturanAplikasi,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatePengaturanAplikasiRequest $request, UpdatePengaturanAplikasiAction $action)
    {
        $pengaturanAplikasi = PengaturanAplikasi::firstOrCreate([], [
            'nama' => 'Bumdes Kami',
        ]);

        $action->handle(
            pengaturanAplikasi: $pengaturanAplikasi,
            data: $request->safe()->except('logo'),
            logo: $request->file('logo'),
        );

        return Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Pengaturan aplikasi berhasil diperbarui.',
        ])->back();
    }
}
