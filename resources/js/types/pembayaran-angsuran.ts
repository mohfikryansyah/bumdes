export type MetodePembayaran = 'cash' | 'bank_transfer' | 'midtrans';

export type StatusPembayaran = 'paid' | 'pending' | 'failed' | 'expired';

export interface PembayaranAngsuran {
    id: number;

    angsuran_id: number;

    invoice: string;

    tunai: number;
    kembalian: number;
    total_keseluruhan: number;

    metode_pembayaran: MetodePembayaran;
    status_pembayaran: StatusPembayaran;

    url_pembayaran: string | null;

    created_at: string;
    updated_at: string;
}

export interface PembayaranAngsuranForm {
    angsuran_id: number | '';

    tunai: number | '';
    total_keseluruhan: number | '';

    metode_pembayaran: MetodePembayaran;

    status_pembayaran: StatusPembayaran;
}
