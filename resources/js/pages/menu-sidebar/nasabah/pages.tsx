import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, LaravelPaginator } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from '@/components/ui/card';
import { DataTable } from '@/components/datatable/data-table';
import { columns } from './partials/columns';
import { Nasabah } from '@/types/nasabah';
import nasabahRoute from '@/routes/nasabah';
import { Button } from '@/components/ui/button';
import { useAuthorization } from '@/hooks/use-authorization';

interface Props {
    nasabah: LaravelPaginator<Nasabah>;
}

export default function PAGENasabah({ nasabah }: Props) {
    const { canAny } = useAuthorization();

    return (
        <>
            <Head title="Nasabah" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Nasabah</CardTitle>
                        <CardDescription>Semua Nasabah</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <DataTable
                            columns={columns}
                            paginator={nasabah}
                            action={nasabahRoute.index}
                        >
                            <Button className="not-lg:w-full">
                                Create New
                            </Button>
                            {canAny(['nasabah-access', 'dashboard-access']) && (
                                <Link href={nasabahRoute.create()}>
                                    <Button>Tambah Nasabah</Button>
                                </Link>
                            )}
                        </DataTable>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
