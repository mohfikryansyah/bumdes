<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PengaturanAplikasi extends Model
{
    protected $table = 'pengaturan_aplikasi';

    protected $fillable = [
        'nama',
        'logo',
        'alamat_bumdes',
        'no_telp',
        'email',
        'media_sosial',
    ];
}
