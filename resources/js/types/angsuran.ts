export interface Angsuran {
    id: number;
    uuid: string;

    pinjaman_id: number;

    angsuran_ke: number;
    tanggal_bayar: string;

    jumlah_bayar: number;
    sisa_pinjaman: number;

    created_at: string;
    updated_at: string;
}

export interface AngsuranForm {
    pinjaman_id: number | '';

    angsuran_ke: number | '';
    tanggal_bayar: string;

    jumlah_bayar: number | '';
    sisa_pinjaman: number | '';
}