<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Nasabah extends Model
{
    /** @use HasFactory<\Database\Factories\NasabahFactory> */
    use HasFactory, HasUuids;

    protected $table = 'nasabah';
    protected $guarded = ['id'];
    
    public function uniqueIds(): array
    {
        return ['uuid'];
    }

    public function scopeSearch(Builder $query, ?string $search): void
    {
        $query->when($search, fn($q) => $q->whereAny(['nama_lengkap', 'nik'], 'like', "%{$search}%"));
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }

    public function pengajuanPinjaman()
    {
        return $this->hasMany(PengajuanPinjaman::class, 'nasabah_id', 'id');
    }
}
