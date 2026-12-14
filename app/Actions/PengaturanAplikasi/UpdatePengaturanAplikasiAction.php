<?php

namespace App\Actions\PengaturanAplikasi;

use App\Models\PengaturanAplikasi;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class UpdatePengaturanAplikasiAction
{
    public function handle(PengaturanAplikasi $pengaturanAplikasi, array $data, ?UploadedFile $logo = null): PengaturanAplikasi
    {
        $pengaturanAplikasi = DB::transaction(function () use ($pengaturanAplikasi, $data, $logo) {
            if ($logo) {
                if ($pengaturanAplikasi->logo) {
                    Storage::disk('public')->delete($pengaturanAplikasi->logo);
                }

                $data['logo'] = $logo->store('pengaturan-aplikasi', 'public');
            }

            $pengaturanAplikasi->update($data);

            return $pengaturanAplikasi->fresh();
        });

        Cache::forget('pengaturan-aplikasi');

        return $pengaturanAplikasi;
    }
}
