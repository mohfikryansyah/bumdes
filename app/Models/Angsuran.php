<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Angsuran extends Model
{
    /** @use HasFactory<\Database\Factories\AngsuranFactory> */
    use HasFactory;

    protected $table = 'angsuran';
    protected $guarded = ['id'];

    public function pinjaman(): BelongsTo
    {
        return $this->belongsTo(Pinjaman::class, 'pinjaman_id', 'id');
    }

    public function pembayaranAngsuran(): HasMany
    {
        return $this->hasMany(PembayaranAngsuran::class, 'angsuran_id', 'id');
    }
}
