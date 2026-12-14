<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Pinjaman extends Model
{
    /** @use HasFactory<\Database\Factories\PinjamanFactory> */
    use HasFactory;

    protected $table = 'pinjaman';

    protected $guarded = ['id'];

    public function pengajuanPinjaman(): BelongsTo
    {
        return $this->belongsTo(PengajuanPinjaman::class, 'pengajuan_pinjaman_id', 'id');
    }

    public function angsuran(): HasMany
    {
        return $this->hasMany(Angsuran::class, 'pinjaman_id', 'id');
    }
}
