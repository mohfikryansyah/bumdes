import { useForm } from '@inertiajs/react';
import { CircleAlert, ImagePlus, Lightbulb } from 'lucide-react';
import { useEffect, useState, type FormEventHandler, type ReactNode } from 'react';
import { toast } from 'sonner';

import NasabahController from '@/actions/App/Http/Controllers/NasabahController';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type { Nasabah, NasabahForm } from '@/types/nasabah';

/* -------------------------------------------------------------------------- */
/*  Konstanta                                                                 */
/* -------------------------------------------------------------------------- */

const PANJANG_NIK = 16;
const PANJANG_MAKS_NO_HP = 15;

/** Input dibuat lebih besar agar nyaman dibaca dan disentuh. */
const inputClass = 'h-12 text-sm md:text-sm';

const hanyaAngka = (nilai: string, maks: number) => nilai.replace(/\D/g, '').slice(0, maks);

/* -------------------------------------------------------------------------- */
/*  Komponen pendukung                                                        */
/* -------------------------------------------------------------------------- */

interface AriaField {
    id: string;
    'aria-invalid': boolean;
    'aria-describedby': string | undefined;
}

interface FormFieldProps {
    id: string;
    label: string;
    hint?: string;
    error?: string;
    className?: string;
    children: (aria: AriaField) => ReactNode;
}

/** Label + petunjuk + kolom isian + pesan error, dengan atribut ARIA yang terhubung. */
function FormField({ id, label, hint, error, className, children }: FormFieldProps) {
    const hintId = hint ? `${id}-hint` : undefined;
    const errorId = error ? `${id}-error` : undefined;

    return (
        <div className={cn('space-y-2', className)}>
            <Label htmlFor={id} className="text-sm">
                {label}
            </Label>

            {hint && (
                <p id={hintId} className="text-sm text-muted-foreground">
                    {hint}
                </p>
            )}

            {children({
                id,
                'aria-invalid': Boolean(error),
                'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
            })}

            {error && (
                <p id={errorId} role="alert" className="flex items-start gap-1.5 text-sm font-medium text-destructive">
                    <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {error}
                </p>
            )}
        </div>
    );
}

interface BagianFormProps {
    nomor: number;
    judul: string;
    deskripsi: string;
    children: ReactNode;
}

function BagianForm({ nomor, judul, deskripsi, children }: BagianFormProps) {
    return (
        <Card>
            <CardHeader className="flex-row items-start gap-4 space-y-0">
                <span
                    className="grid size-10 shrink-0 place-content-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
                    aria-hidden="true"
                >
                    {nomor}
                </span>
                <div className="space-y-1">
                    <CardTitle className="text-lg">{judul}</CardTitle>
                    <CardDescription className="text-sm">{deskripsi}</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">{children}</CardContent>
        </Card>
    );
}

interface UnggahKtpProps {
    aria: AriaField;
    file?: File;
    onChange: (file?: File) => void;
}

function UnggahKtp({ aria, file, onChange }: UnggahKtpProps) {
    const [pratinjau, setPratinjau] = useState<string | null>(null);

    useEffect(() => {
        if (!file) {
            setPratinjau(null);
            return;
        }

        const url = URL.createObjectURL(file);
        setPratinjau(url);

        // Bersihkan object URL agar tidak membocorkan memori.
        return () => URL.revokeObjectURL(url);
    }, [file]);

    return (
        <div className="relative">
            <input {...aria} type="file" accept="image/*" className="peer sr-only" onChange={(e) => onChange(e.target.files?.[0])} />

            <label
                htmlFor={aria.id}
                className={cn(
                    'flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-6 text-center transition-colors',
                    'hover:border-primary hover:bg-primary/5 peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/50',
                    aria['aria-invalid'] ? 'border-destructive' : 'border-input',
                )}
            >
                {pratinjau ? (
                    <>
                        <img src={pratinjau} alt="Pratinjau foto KTP yang dipilih" className="max-h-56 rounded-lg border object-contain" />
                        <span className="text-sm text-muted-foreground">{file?.name}</span>
                        <span className="text-sm font-medium text-primary">Ketuk untuk mengganti foto</span>
                    </>
                ) : (
                    <>
                        <span className="grid size-14 place-content-center rounded-full bg-primary/10 text-primary">
                            <ImagePlus className="size-7" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-medium">Ketuk di sini untuk memilih foto KTP</span>
                        <span className="text-sm text-muted-foreground">Bisa dari galeri atau langsung memotret</span>
                    </>
                )}
            </label>
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/*  Halaman                                                                   */
/* -------------------------------------------------------------------------- */

interface Props {
    nasabah?: Nasabah;
}

export default function FormDataDiriNasabah({ nasabah }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm<NasabahForm>({
        foto_ktp: undefined,
        nik: nasabah?.nik || '',
        nama_lengkap: nasabah?.nama_lengkap || '',
        tempat_lahir: nasabah?.tempat_lahir || '',
        tanggal_lahir: nasabah?.tanggal_lahir || '',
        jenis_kelamin: nasabah?.jenis_kelamin || '',
        no_hp: nasabah?.no_hp || '',
        pekerjaan: nasabah?.pekerjaan || '',
        alamat: nasabah?.alamat || '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(NasabahController.store().url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Data diri Anda berhasil disimpan.');
                reset('foto_ktp');
            },
            onError: () => {
                toast.error('Data belum tersimpan. Mohon periksa kolom yang berwarna merah.');
            },
        });
    };

    return (
        <form onSubmit={submit} className="mx-auto w-full max-w-3xl space-y-6 p-4" noValidate>
            {/* Pembuka */}
            <header className="space-y-4">
                <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-3xl">Data diri nasabah</h1>
                <p className="max-w-prose text-pretty text-base text-muted-foreground">
                    Isi data berikut sesuai dengan yang tertulis di KTP Anda. Data ini diperlukan sebelum Anda dapat mengajukan pinjaman.
                </p>

                <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
                    <Lightbulb className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    <p className="text-sm">
                        <span className="font-medium">Tips:</span> siapkan KTP Anda di dekat Anda, lalu salin data satu per satu. Isi dari atas ke bawah, tidak perlu
                        terburu-buru.
                    </p>
                </div>
            </header>

            {/* 1. Foto KTP */}
            <BagianForm nomor={1} judul="Foto KTP" deskripsi="Foto KTP dipakai pengurus untuk mencocokkan data Anda.">
                <FormField
                    id="foto_ktp"
                    label="Foto KTP"
                    hint="Pastikan seluruh bagian KTP terlihat jelas, tidak buram, dan tidak terkena pantulan cahaya."
                    error={errors.foto_ktp}
                    className="md:col-span-2"
                >
                    {(aria) => <UnggahKtp aria={aria} file={data.foto_ktp} onChange={(file) => setData('foto_ktp', file)} />}
                </FormField>
            </BagianForm>

            {/* 2. Identitas */}
            <BagianForm nomor={2} judul="Identitas sesuai KTP" deskripsi="Salin persis seperti yang tertulis di KTP.">
                <FormField
                    id="nik"
                    label="Nomor Induk Kependudukan (NIK)"
                    hint="Angka 16 digit yang ada di bagian paling atas KTP."
                    error={errors.nik}
                    className="md:col-span-2"
                >
                    {(aria) => (
                        <>
                            <Input
                                {...aria}
                                className={inputClass}
                                inputMode="numeric"
                                autoComplete="off"
                                value={data.nik}
                                onChange={(e) => setData('nik', hanyaAngka(e.target.value, PANJANG_NIK))}
                                placeholder="Contoh: 7571012345670001"
                                maxLength={PANJANG_NIK}
                            />
                            <p className="text-sm tabular-nums text-muted-foreground" aria-live="polite">
                                {data.nik.length} dari {PANJANG_NIK} angka sudah diisi
                            </p>
                        </>
                    )}
                </FormField>

                <FormField
                    id="nama_lengkap"
                    label="Nama lengkap"
                    hint="Tulis lengkap tanpa disingkat."
                    error={errors.nama_lengkap}
                    className="md:col-span-2"
                >
                    {(aria) => (
                        <Input
                            {...aria}
                            className={inputClass}
                            autoComplete="name"
                            value={data.nama_lengkap}
                            onChange={(e) => setData('nama_lengkap', e.target.value)}
                            placeholder="Contoh: Siti Aminah"
                        />
                    )}
                </FormField>

                <FormField id="tempat_lahir" label="Tempat lahir" hint="Kota atau desa tempat Anda lahir." error={errors.tempat_lahir}>
                    {(aria) => (
                        <Input
                            {...aria}
                            className={inputClass}
                            value={data.tempat_lahir}
                            onChange={(e) => setData('tempat_lahir', e.target.value)}
                            placeholder="Contoh: Gorontalo"
                        />
                    )}
                </FormField>

                <FormField id="tanggal_lahir" label="Tanggal lahir" hint="Pilih tanggal, bulan, dan tahun lahir." error={errors.tanggal_lahir}>
                    {(aria) => (
                        <Input
                            {...aria}
                            className={inputClass}
                            type="date"
                            autoComplete="bday"
                            value={data.tanggal_lahir}
                            onChange={(e) => setData('tanggal_lahir', e.target.value)}
                        />
                    )}
                </FormField>

                <FormField id="jenis_kelamin" label="Jenis kelamin" hint="Ketuk kolom di bawah, lalu pilih salah satu." error={errors.jenis_kelamin}>
                    {(aria) => (
                        <Select value={data.jenis_kelamin} onValueChange={(value) => setData('jenis_kelamin', value)}>
                            <SelectTrigger {...aria} className="h-12 w-full text-sm data-[size=default]:h-12">
                                <SelectValue placeholder="Pilih jenis kelamin" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Laki-laki" className="py-3 text-sm">
                                    Laki-laki
                                </SelectItem>
                                <SelectItem value="Perempuan" className="py-3 text-sm">
                                    Perempuan
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    )}
                </FormField>
            </BagianForm>

            {/* 3. Kontak & pekerjaan */}
            <BagianForm nomor={3} judul="Kontak, pekerjaan, dan alamat" deskripsi="Agar pengurus mudah menghubungi dan menemukan Anda.">
                <FormField
                    id="no_hp"
                    label="Nomor HP"
                    hint="Gunakan nomor yang aktif dan bisa dihubungi, sebaiknya yang terhubung dengan WhatsApp."
                    error={errors.no_hp}
                >
                    {(aria) => (
                        <Input
                            {...aria}
                            className={inputClass}
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel"
                            value={data.no_hp}
                            onChange={(e) => setData('no_hp', hanyaAngka(e.target.value, PANJANG_MAKS_NO_HP))}
                            placeholder="Contoh: 081234567890"
                        />
                    )}
                </FormField>

                <FormField id="pekerjaan" label="Pekerjaan" hint="Sebutkan pekerjaan atau usaha Anda saat ini." error={errors.pekerjaan}>
                    {(aria) => (
                        <Input
                            {...aria}
                            className={inputClass}
                            value={data.pekerjaan}
                            onChange={(e) => setData('pekerjaan', e.target.value)}
                            placeholder="Contoh: Petani, pedagang, nelayan"
                        />
                    )}
                </FormField>

                <FormField
                    id="alamat"
                    label="Alamat tempat tinggal"
                    hint="Tulis lengkap: nama jalan atau dusun, RT/RW, desa atau kelurahan, dan kecamatan."
                    error={errors.alamat}
                    className="md:col-span-2"
                >
                    {(aria) => (
                        <Textarea
                            {...aria}
                            className="min-h-32 text-sm md:text-sm"
                            autoComplete="street-address"
                            value={data.alamat}
                            onChange={(e) => setData('alamat', e.target.value)}
                            placeholder="Contoh: Jl. Mawar No. 5, RT 02/RW 01, Desa Sukamaju, Kec. Kota Utara"
                            rows={4}
                        />
                    )}
                </FormField>
            </BagianForm>

            {/* Simpan */}
            <div className="flex flex-col gap-4 rounded-xl border border-primary/20 bg-primary/5 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm">Periksa kembali semua isian Anda, lalu tekan tombol simpan.</p>
                <Button type="submit" size="lg" disabled={processing} className="h-12 px-8 text-sm">
                    {processing ? 'Sedang menyimpan...' : 'Simpan data diri'}
                </Button>
            </div>
        </form>
    );
}