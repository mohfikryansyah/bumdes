<?php

namespace App\Enums;

enum Page: string
{
    case PengaturanAplikasiPAGES = 'menu-sidebar/pengaturan-aplikasi/pages';
    case PengaturanPembayaranPAGES = 'menu-sidebar/pengaturan-pembayaran/pages';
    case RekeningBankPAGES = 'menu-sidebar/rekening-bank/pages';
    case PengajuanPinjamanPAGES = 'menu-sidebar/pengajuan-pinjaman/pages';
}
