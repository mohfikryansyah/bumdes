<?php

namespace App\Actions\Nasabah;

use App\Models\Nasabah;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Auth;

class CreateNasabahAction
{
    public function handle(array $data, ?UploadedFile $ktp = null)
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        if ($ktp) {
            $ktpPath = $ktp->store('KTP', 'public');
            $data['foto_ktp'] = $ktpPath;
        }

        $nasabah = Nasabah::create([
            'user_id' => $user->id,
            'nama_lengkap' => $data['nama_lengkap'],
            'nik' => $data['nik'],
            'tempat_lahir' => $data['tempat_lahir'],
            'tanggal_lahir' => $data['tanggal_lahir'],
            'jenis_kelamin' => $data['jenis_kelamin'],
            'no_hp' => $data['no_hp'],
            'pekerjaan' => $data['pekerjaan'],
            'alamat' => $data['alamat'],
            'foto_ktp' => $data['foto_ktp'],
        ]);

        return $nasabah;
    }
}
