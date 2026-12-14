import React, { useEffect } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useAuthorization } from '@/hooks/use-authorization';
import { Banknote, CreditCard, Save } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import PengaturanPembayaranController from '@/actions/App/Http/Controllers/PengaturanPembayaranController';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Heading from '@/components/heading';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import HeadingCustom from '@/components/custom/heading-custom';

export default function Payment({
    setting,
    paymentSettingSources = {},
    supportedGateways = [],
    webhookUrls = {},
    webhookWarnings = [],
}: {
    setting: any;
    paymentSettingSources: Record<string, any>;
    supportedGateways: { value: string; label: string }[];
    webhookUrls: Record<string, string>;
    webhookWarnings: string[];
}) {
    const { flash } = usePage();
    const { can } = useAuthorization();
    const canUpdatePaymentSettings = can('pengaturan-pembayaran-update');

    const { data, setData, put, errors, processing } = useForm({
        default_gateway: setting?.default_gateway ?? 'cash',
        bank_transfer_enabled: setting?.bank_transfer_enabled ?? false,
        midtrans_enabled: setting?.midtrans_enabled ?? false,
        midtrans_server_key: '',
        midtrans_client_key: setting?.midtrans_client_key ?? '',
        midtrans_production: setting?.midtrans_production ?? false,
    });

    const handleSubmit = (e: any) => {
        e.preventDefault();
        put(PengaturanPembayaranController.update().url, {
            preserveScroll: true,
        });
    };

    const isGatewaySelectable = (gateway: string) => {
        if (gateway === 'cash') return true;
        if (gateway === 'bank_transfer') return data.bank_transfer_enabled;
        if (gateway === 'midtrans') return data.midtrans_enabled;
        return false;
    };

    const renderSecretHint = (field: string, keepMessage: string) => {
        const source = paymentSettingSources?.[field];

        if (!source) {
            return null;
        }

        if (source.managed_by_environment) {
            return (
                <p className="text-xs text-amber-600 dark:text-amber-400">
                    Secret dikelola oleh environment dan tidak bisa diubah dari
                    dashboard.
                </p>
            );
        }

        if (source.configured) {
            return (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                    Tersimpan:{' '}
                    <span className="font-medium">{source.masked}</span>.{' '}
                    {keepMessage}
                </p>
            );
        }

        return null;
    };

    return (
        <>
            <Head title="Pengaturan Payment" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <HeadingCustom
                    title="Pengaturan Payment Gateway"
                    description="Konfigurasi metode pembayaran dan gateway"
                />

                <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
                    {/* Default Gateway */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Banknote size={18} />
                                Gateway Default
                            </CardTitle>
                            <CardDescription>
                                Gateway pembayaran default yang digunakan kasir
                                saat membuka halaman transaksi.
                            </CardDescription>
                            {!canUpdatePaymentSettings && (
                                <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300">
                                    Anda hanya memiliki akses lihat. Perubahan
                                    payment settings memerlukan permission
                                    update dan konfirmasi password ulang.
                                </div>
                            )}
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-2">
                                <Label>Pilih Gateway</Label>

                                <Select
                                    value={data.default_gateway}
                                    onValueChange={(value) =>
                                        setData('default_gateway', value)
                                    }
                                    disabled={!canUpdatePaymentSettings}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Theme" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            {supportedGateways.map((gw) => (
                                                <SelectItem
                                                    key={gw.value}
                                                    value={gw.value}
                                                    disabled={
                                                        !isGatewaySelectable(
                                                            gw.value,
                                                        )
                                                    }
                                                >
                                                    {gw.label}
                                                    {!isGatewaySelectable(
                                                        gw.value,
                                                    ) && ' (nonaktif)'}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                        <CardFooter>
                            {errors?.default_gateway && (
                                <small className="mt-1 text-xs text-red-500">
                                    {errors.default_gateway}
                                </small>
                            )}
                        </CardFooter>
                    </Card>

                    {/* Bank Transfer */}
                    <Card>
                        <CardHeader className="flex items-center justify-between">
                            <CardTitle>🏦 Transfer Bank</CardTitle>
                            <Label
                                className={`flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                                    data.bank_transfer_enabled
                                        ? 'bg-primary/30 text-primary dark:bg-primary-foreground dark:text-primary-foreground'
                                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                                }`}
                            >
                                <Checkbox
                                    checked={data.bank_transfer_enabled}
                                    onCheckedChange={(checked) =>
                                        setData(
                                            'bank_transfer_enabled',
                                            checked,
                                        )
                                    }
                                    disabled={!canUpdatePaymentSettings}
                                />
                                {data.bank_transfer_enabled
                                    ? 'Aktif'
                                    : 'Nonaktif'}
                            </Label>
                        </CardHeader>
                        <CardContent>
                            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                                Pembayaran manual via transfer bank. Kasir akan
                                memasukkan transaksi dengan status pending,
                                kemudian admin mengkonfirmasi setelah dana
                                diterima.
                            </p>

                            <Link href={'#'}>Kelola Rekening Bank →</Link>
                        </CardContent>
                    </Card>

                    {/* Midtrans */}
                    <Card>
                        <CardHeader className="flex items-center justify-between">
                            <CardTitle>Midtrans Snap</CardTitle>
                            <Label
                                className={`flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                                    data.midtrans_enabled
                                        ? 'bg-primary/30 text-primary dark:bg-primary-foreground dark:text-primary-foreground'
                                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                                }`}
                            >
                                <Checkbox
                                    checked={data.midtrans_enabled}
                                    onCheckedChange={(checked) =>
                                        setData('midtrans_enabled', checked)
                                    }
                                    disabled={!canUpdatePaymentSettings}
                                />
                                {data.midtrans_enabled ? 'Aktif' : 'Nonaktif'}
                            </Label>
                        </CardHeader>
                        <CardContent>
                            <div
                                className={`space-y-4 ${
                                    !data.midtrans_enabled
                                        ? 'pointer-events-none opacity-50'
                                        : ''
                                }`}
                            >
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label>Server Key</Label>
                                        <Input
                                            type="password"
                                            value={data.midtrans_server_key}
                                            onChange={(e) =>
                                                setData(
                                                    'midtrans_server_key',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder={
                                                paymentSettingSources
                                                    ?.midtrans_server_key
                                                    ?.configured
                                                    ? 'Kosongkan untuk mempertahankan nilai saat ini'
                                                    : 'SB-Mid-server-xxx'
                                            }
                                            disabled={
                                                !canUpdatePaymentSettings ||
                                                paymentSettingSources
                                                    ?.midtrans_server_key
                                                    ?.managed_by_environment
                                            }
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>Client Key</Label>
                                        <Input
                                            type="text"
                                            value={data.midtrans_client_key}
                                            onChange={(e) =>
                                                setData(
                                                    'midtrans_client_key',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="SB-Mid-client-xxx"
                                            disabled={!canUpdatePaymentSettings}
                                        />
                                    </div>
                                </div>
                                {renderSecretHint(
                                    'midtrans_server_key',
                                    'Isi ulang hanya jika ingin mengganti secret.',
                                )}
                                <Label>
                                    <Checkbox
                                        checked={data.midtrans_production}
                                        onCheckedChange={(checked) =>
                                            setData(
                                                'midtrans_production',
                                                checked,
                                            )
                                        }
                                        disabled={!canUpdatePaymentSettings}
                                    />
                                    <span className="text-sm text-slate-600 dark:text-slate-400">
                                        Mode Produksi
                                    </span>
                                </Label>
                            </div>
                        </CardContent>
                        <CardFooter>
                            {errors?.midtrans_server_key && (
                                <small className="mt-1 text-xs text-red-500">
                                    {errors.midtrans_server_key}
                                </small>
                            )}
                        </CardFooter>
                    </Card>

                    {/* Webhook URLs Info */}
                    <Card>
                        <CardHeader>
                            <CardTitle>🔗 Webhook URLs</CardTitle>
                            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                                Salin URL berikut dan paste ke dashboard
                                Midtrans sebagai Notification/Callback URL.
                            </p>
                            {webhookWarnings.length > 0 && (
                                <div className="mb-4 space-y-2">
                                    {webhookWarnings.map((warning) => (
                                        <div
                                            key={warning}
                                            className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300"
                                        >
                                            {warning}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-2">
                                <Label>Midtrans Notification URL</Label>
                                <div className="flex items-center gap-2">
                                    <Input
                                        type="text"
                                        readOnly
                                        value={webhookUrls.midtrans || ''}
                                    />
                                    <Button
                                        type="button"
                                        onClick={() => {
                                            navigator.clipboard.writeText(
                                                webhookUrls.midtrans || '',
                                            );
                                            toast.success('URL disalin!');
                                        }}
                                    >
                                        Salin
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end">
                        <Button
                            type="submit"
                            disabled={processing || !canUpdatePaymentSettings}
                        >
                            <Save size={18} />
                            {processing ? 'Menyimpan...' : 'Simpan Konfigurasi'}
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}
