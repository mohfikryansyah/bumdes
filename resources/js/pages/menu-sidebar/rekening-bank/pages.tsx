import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Delete, Edit, Plus, Trash } from 'lucide-react';

export default function PAGESRekeningBank() {
    return (
        <>
            <Head title="Rekening Bank" />
            <div className="flex h-full flex-1 flex-col gap-2 rounded-xl p-4">
                <div className="mb-5 grid gap-1">
                    <h1 className="text-xl font-semibold tracking-tight">
                        Pengaturan Rekening Bank
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Kelola rekening bank untuk pembayaran transfer
                    </p>
                </div>
                <Card className="max-w-3xl">
                    <CardHeader className="flex items-center justify-between">
                        <CardTitle>Rekening Bank</CardTitle>
                        <Button>
                            <Plus className="size-5" />
                            Tambah Rekening
                        </Button>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="divide-y divide-gray-200">
                            <div className="flex items-center gap-4 p-4">
                                <div className="size-12 rounded-xl bg-primary"></div>
                                <div className="">
                                    <h1 className="font-medium text-foreground">
                                        Bank Name
                                    </h1>
                                    <p className="text-sm text-muted-foreground">
                                        Bank Account Number - Nama Pemilik
                                    </p>
                                </div>
                                <div className="ml-auto flex items-center gap-1">
                                    <Button>Status</Button>
                                    <Button
                                        size={'icon'}
                                        variant={'ghost'}
                                        className="hover:bg-orange-100"
                                    >
                                        <Edit className="size-4 text-orange-400" />
                                    </Button>
                                    <Button
                                        size={'icon'}
                                        variant={'ghost'}
                                        className="hover:bg-red-100"
                                    >
                                        <Trash className="size-4 text-red-400" />
                                    </Button>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-4">
                                <div className="size-12 rounded-xl bg-primary"></div>
                                <div className="">
                                    <h1 className="font-medium text-foreground">
                                        Bank Name
                                    </h1>
                                    <p className="text-sm text-muted-foreground">
                                        Bank Account Number - Nama Pemilik
                                    </p>
                                </div>
                                <div className="ml-auto flex items-center gap-1">
                                    <Button>Status</Button>
                                    <Button
                                        size={'icon'}
                                        variant={'ghost'}
                                        className="hover:bg-orange-100"
                                    >
                                        <Edit className="size-4 text-orange-400" />
                                    </Button>
                                    <Button
                                        size={'icon'}
                                        variant={'ghost'}
                                        className="hover:bg-red-100"
                                    >
                                        <Trash className="size-4 text-red-400" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
