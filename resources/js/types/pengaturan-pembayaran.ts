export interface PengaturanPembayaran {
    id: number;
    default_gateway: string;
    bank_transfer_enabled: boolean;
    midtrans_enabled: boolean;
    midtrans_server_key: string | null;
    midtrans_client_key: string | null;
    created_at: string;
    updated_at: string;
}

export interface PengaturanPembayaranForm {
    default_gateway: string;
    bank_transfer_enabled: boolean;
    midtrans_enabled: boolean;
    midtrans_server_key: string;
    midtrans_client_key: string;
}