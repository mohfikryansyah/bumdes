export type PinjamanStatus = 'Belum Lunas' | 'Lunas';

export interface Pinjaman {
    id: number;
    uuid: string;

    pengajuan_pinjaman_id: number;

    nomor_pinjaman: string;
    tanggal_pinjaman: string;

    pokok_pinjaman: number;
    bunga_pinjaman: number;
    total_pinjaman: number;

    status_pinjaman: PinjamanStatus;

    created_at: string;
    updated_at: string;
}

export interface PinjamanForm {
    pengajuan_pinjaman_id: number | '';

    nomor_pinjaman: string;
    tanggal_pinjaman: string;

    pokok_pinjaman: number | '';
    bunga_pinjaman: number | '';
    total_pinjaman: number | '';

    status_pinjaman: PinjamanStatus;
}