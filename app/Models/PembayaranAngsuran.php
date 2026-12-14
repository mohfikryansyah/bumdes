<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PembayaranAngsuran extends Model
{
    /** @use HasFactory<\Database\Factories\PembayaranAngsuranFactory> */
    use HasFactory;

    protected $table = 'pembayaran_angsuran';
    protected $guarded = ['id'];

    public function angsuran(): BelongsTo
    {
        return $this->belongsTo(Angsuran::class, 'angsuran_id', 'id');
    }
}
