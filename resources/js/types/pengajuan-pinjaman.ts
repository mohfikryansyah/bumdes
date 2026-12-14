import { Nasabah } from "./nasabah";

export interface PengajuanPinjaman {
    id: number;
    uuid: string;
    nasabah_id: number;
    nasabah: Nasabah;
    tanggal_pengajuan: string;
    jumlah_pinjaman: number;
    tenor: number;
    tujuan: string;
    created_at: string;
    updated_at: string;
}

export interface PengajuanPinjamanForm {
    nasabah_id: number | '';
    tanggal_pengajuan: string;
    jumlah_pinjaman: number | '';
    tenor: number | '';
    tujuan: string;
}

export interface StatusPengajuan {
  id: number;
  pengajuan_pinjaman: PengajuanPinjaman;
  status: string;
  keterangan: string | null;
  created_at: string;
  updated_at: string;
}

export interface StatusPengajuanForm {
  status: string;
  keterangan: string | null;
}