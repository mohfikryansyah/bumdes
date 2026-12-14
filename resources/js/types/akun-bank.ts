export interface AkunBank {
    id: number;
    nama_bank: string;
    nomor_rekening: string;
    nama_pemilik: string;
    logo: string | null;
    is_active: boolean;
    sort_order: number;
    created_at: string;
    updated_at: string;
}

export interface AkunBankForm {
    nama_bank: string;
    nomor_rekening: string;
    nama_pemilik: string;
    logo: File | null;
    is_active: boolean;
    sort_order: number;
}