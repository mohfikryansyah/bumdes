<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class PengajuanPinjaman extends Model
{
    /** @use HasFactory<\Database\Factories\PengajuanPinjamanFactory> */
    use HasFactory;

    protected $table = 'pengajuan_pinjaman';
    protected $guarded = ['id'];

    public function nasabah(): BelongsTo
    {
        return $this->belongsTo(Nasabah::class, 'nasabah_id', 'id');
    }

    public function pinjaman(): HasOne
    {
        return $this->hasOne(Pinjaman::class, 'pinjaman_id', 'id');
    }
}
