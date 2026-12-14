export interface Nasabah {
    id: number;
    uuid: string;
    user_id: number;

    nik: string;
    nama_lengkap: string;
    tempat_lahir: string;
    tanggal_lahir: string;

    jenis_kelamin: 'Laki-laki' | 'Perempuan';

    alamat: string;
    no_hp: string;
    pekerjaan: string;

    created_at: string;
    updated_at: string;
}

export interface NasabahForm {
    foto_ktp: File | undefined;
    nik: string;
    nama_lengkap: string;
    tempat_lahir: string;
    tanggal_lahir: string;
    jenis_kelamin: string;
    no_hp: string;
    pekerjaan: string;
    alamat: string;
}
