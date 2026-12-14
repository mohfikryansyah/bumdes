import HeadingCustom from '@/components/custom/heading-custom';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { PengaturanAplikasi as PengaturanAplikasiType } from '@/types/pengaturan-aplikasi';
import { Head, useForm } from '@inertiajs/react';
import { ImageUp, Loader2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import pengaturanAplikasiRoute from '@/routes/pengaturan-aplikasi';

interface Props {
    pengaturanAplikasi: PengaturanAplikasiType;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Pengaturan Aplikasi', href: '/pengaturan-aplikasi' },
];

export default function PengaturanAplikasi({ pengaturanAplikasi }: Props) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(
        pengaturanAplikasi?.logo ? `/storage/${pengaturanAplikasi.logo}` : null,
    );

    const { data, setData, post, errors, processing, transform } = useForm({
        nama: pengaturanAplikasi?.nama ?? '',
        logo: null as File | null,
        alamat_bumdes: pengaturanAplikasi?.alamat_bumdes ?? '',
        no_telp: pengaturanAplikasi?.no_telp ?? '',
        email: pengaturanAplikasi?.email ?? '',
        media_sosial: pengaturanAplikasi?.media_sosial ?? '',
    });

    console.log(preview)

    useEffect(() => {
        return () => {
            if (preview && preview.startsWith('blob:')) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            return;
        }

        if (preview && preview.startsWith('blob:')) {
            URL.revokeObjectURL(preview);
        }

        setData('logo', file);
        setPreview(URL.createObjectURL(file));
    };

    const handleRemoveLogo = () => {
        if (preview && preview.startsWith('blob:')) {
            URL.revokeObjectURL(preview);
        }
        setData('logo', null);
        setPreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        transform((data) => ({
            ...data,
            _method: 'put',
        }));

        post(pengaturanAplikasiRoute.update().url, {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Pengaturan Aplikasi" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <HeadingCustom
                    title="Pengaturan Aplikasi"
                    description="Konfigurasi pengaturan aplikasi"
                />
                <Card>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Logo */}
                            <div className="flex items-start gap-4">
                                <div className="group relative size-24 shrink-0 overflow-hidden rounded-lg border bg-muted">
                                    {preview ? (
                                        <>
                                            <img
                                                src={preview}
                                                alt="Preview logo"
                                                className="size-full object-cover"
                                            />
                                            <button
                                                type="button"
                                                onClick={handleRemoveLogo}
                                                className="absolute top-1 right-1 rounded-full bg-black/60 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
                                            >
                                                <X className="size-3" />
                                            </button>
                                        </>
                                    ) : (
                                        <div className="flex size-full items-center justify-center text-muted-foreground">
                                            <ImageUp className="size-8" />
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1 space-y-2">
                                    <Label>Logo Aplikasi</Label>
                                    <Input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        onChange={handleLogoChange}
                                        className="w-fit"
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Format PNG, JPG, atau WEBP. Maks. 2MB.
                                    </p>
                                    {errors.logo && (
                                        <InputError>{errors.logo}</InputError>
                                    )}
                                </div>
                            </div>

                            {/* Nama Aplikasi */}
                            <div className="grid gap-2">
                                <Label htmlFor="nama">Nama Aplikasi</Label>
                                <Input
                                    id="nama"
                                    value={data.nama}
                                    onChange={(e) =>
                                        setData('nama', e.target.value)
                                    }
                                />
                                {errors.nama && (
                                    <InputError>{errors.nama}</InputError>
                                )}
                            </div>

                            {/* Alamat */}
                            <div className="grid gap-2">
                                <Label htmlFor="alamat_bumdes">Alamat</Label>
                                <Textarea
                                    id="alamat_bumdes"
                                    rows={3}
                                    value={data.alamat_bumdes}
                                    onChange={(e) =>
                                        setData(
                                            'alamat_bumdes',
                                            e.target.value,
                                        )
                                    }
                                />
                                {errors.alamat_bumdes && (
                                    <InputError>
                                        {errors.alamat_bumdes}
                                    </InputError>
                                )}
                            </div>

                            {/* No. Telp & Email */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="no_telp">No. Telepon</Label>
                                    <Input
                                        id="no_telp"
                                        type="tel"
                                        value={data.no_telp}
                                        onChange={(e) =>
                                            setData('no_telp', e.target.value)
                                        }
                                    />
                                    {errors.no_telp && (
                                        <InputError>
                                            {errors.no_telp}
                                        </InputError>
                                    )}
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                    />
                                    {errors.email && (
                                        <InputError>
                                            {errors.email}
                                        </InputError>
                                    )}
                                </div>
                            </div>

                            {/* Media Sosial */}
                            <div className="grid gap-2">
                                <Label htmlFor="media_sosial">
                                    Media Sosial
                                </Label>
                                <Textarea
                                    id="media_sosial"
                                    rows={2}
                                    placeholder="Contoh: Instagram: @nama_akun, Facebook: nama halaman"
                                    value={data.media_sosial}
                                    onChange={(e) =>
                                        setData(
                                            'media_sosial',
                                            e.target.value,
                                        )
                                    }
                                />
                                {errors.media_sosial && (
                                    <InputError>
                                        {errors.media_sosial}
                                    </InputError>
                                )}
                            </div>

                            <div className="flex justify-end border-t pt-4">
                                <Button type="submit" disabled={processing}>
                                    {processing && (
                                        <Loader2 className="mr-2 size-4 animate-spin" />
                                    )}
                                    Simpan Pengaturan
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}