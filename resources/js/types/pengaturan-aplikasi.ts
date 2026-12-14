export interface PengaturanAplikasi {
    id: number;
    nama: string;
    logo: string | null;
    alamat_bumdes: string | null;
    no_telp: string | null;
    email: string | null;
    media_sosial: string | null;
    created_at: string;
    updated_at: string;
}

export interface PengaturanAplikasiForm {
    nama: string;
    logo: string | null;
    alamat_bumdes: string | null;
    no_telp: string | null;
    email: string | null;
    media_sosial: string | null;
}