import { Head, useForm } from '@inertiajs/react';
import { CheckCircle2, Info, Loader2 } from 'lucide-react';
import { useMemo } from 'react';
import type { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { create, store } from '@/routes/users';
import type { BreadcrumbItem } from '@/types';

type RoleOption = { id: number; name: string; permissions: number[] };
type PermissionOption = { id: number; name: string };

type PageProps = {
    roles: RoleOption[];
    permissions: PermissionOption[];
    flash?: { success?: string | null };
};

type CreateUserForm = {
    name: string;
    email: string;
    roles: number[];
    permissions: number[];
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Pengguna', href: create().url },
    { title: 'Tambah pengguna', href: create().url },
];

const GENERAL_GROUP = 'umum';

const humanize = (value: string): string =>
    value.replace(/[-_.:]+/g, ' ').replace(/^\w/, (char) => char.toUpperCase());

const addIds = (current: number[], ids: number[]): number[] => [
    ...new Set([...current, ...ids]),
];

const removeIds = (current: number[], ids: number[]): number[] =>
    current.filter((id) => !ids.includes(id));

/** Mengelompokkan permission berdasarkan prefix, mis. "users.create" masuk grup "users". */
function groupPermissions(
    permissions: PermissionOption[],
): [string, PermissionOption[]][] {
    const groups = new Map<string, PermissionOption[]>();

    for (const permission of permissions) {
        const key = permission.name.includes('-')
            ? permission.name.split('-')[0]
            : GENERAL_GROUP;
        groups.set(key, [...(groups.get(key) ?? []), permission]);
    }

    return [...groups.entries()];
}

export default function CreateUser({ roles, permissions, flash }: PageProps) {
    const { data, setData, post, transform, processing, errors, reset } =
        useForm<CreateUserForm>({
            name: '',
            email: '',
            roles: [],
            permissions: [],
        });

    const groups = useMemo(() => groupPermissions(permissions), [permissions]);

    // Permission yang sudah didapat user dari role terpilih.
    const inheritedIds = useMemo(
        () =>
            new Set(
                roles
                    .filter((role) => data.roles.includes(role.id))
                    .flatMap((role) => role.permissions),
            ),
        [roles, data.roles],
    );

    const toggleRole = (id: number, checked: boolean) =>
        setData('roles', checked ? addIds(data.roles, [id]) : removeIds(data.roles, [id]));

    const togglePermission = (id: number, checked: boolean) =>
        setData(
            'permissions',
            checked ? addIds(data.permissions, [id]) : removeIds(data.permissions, [id]),
        );

    const toggleGroup = (items: PermissionOption[], checked: boolean) => {
        const ids = items.filter((item) => !inheritedIds.has(item.id)).map((item) => item.id);
        setData(
            'permissions',
            checked ? addIds(data.permissions, ids) : removeIds(data.permissions, ids),
        );
    };

    const submit: FormEventHandler = (event) => {
        event.preventDefault();

        // Hanya kirim permission langsung; permission dari role sudah ikut lewat role.
        transform((current) => ({
            ...current,
            permissions: current.permissions.filter((id) => !inheritedIds.has(id)),
        }));

        post(store().url, {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <>
            <Head title="Tambah pengguna" />

            <form
                onSubmit={submit}
                noValidate
                className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 md:p-6"
            >
                <header className="space-y-1">
                    <h1 className="text-2xl font-semibold tracking-tight">Tambah pengguna</h1>
                    <p className="text-sm text-muted-foreground">
                        Buat akun baru dan tentukan akses awalnya.
                    </p>
                </header>

                {flash?.success && (
                    <Alert className="border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100">
                        <CheckCircle2 className="size-4" />
                        <AlertTitle>Akun berhasil dibuat</AlertTitle>
                        <AlertDescription>{flash.success}</AlertDescription>
                    </Alert>
                )}

                <Card>
                    <CardHeader>
                        <CardTitle>Data akun</CardTitle>
                        <CardDescription>
                            Pengguna akan menerima email untuk menentukan password-nya sendiri.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-5 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Nama lengkap</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(event) => setData('name', event.target.value)}
                                autoComplete="off"
                                autoFocus
                                required
                                aria-invalid={!!errors.name}
                                placeholder="Contoh: Budi Santoso"
                            />
                            <InputError message={errors.name} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(event) => setData('email', event.target.value)}
                                autoComplete="off"
                                required
                                aria-invalid={!!errors.email}
                                placeholder="nama@instansi.go.id"
                            />
                            <InputError message={errors.email} />
                        </div>

                        <Alert className="sm:col-span-2">
                            <Info className="size-4" />
                            <AlertDescription>
                                Tautan atur password dikirim otomatis setelah akun dibuat.
                            </AlertDescription>
                        </Alert>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Role</CardTitle>
                        <CardDescription>
                            Pilih satu atau lebih role. Hak akses role terpilih otomatis ikut diberikan.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-3">
                        {roles.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                Belum ada role. Buat role terlebih dahulu atau jalankan seeder.
                            </p>
                        ) : (
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                {roles.map((role) => {
                                    const checked = data.roles.includes(role.id);
                                    const id = `role-${role.id}`;

                                    return (
                                        <Label
                                            key={role.id}
                                            htmlFor={id}
                                            className={cn(
                                                'flex cursor-pointer items-start gap-3 rounded-lg border p-4 font-normal transition-colors hover:bg-accent/50',
                                                checked && 'border-primary bg-primary/5',
                                            )}
                                        >
                                            <Checkbox
                                                id={id}
                                                checked={checked}
                                                onCheckedChange={(value) =>
                                                    toggleRole(role.id, value === true)
                                                }
                                                className="mt-0.5"
                                            />
                                            <span className="grid gap-1">
                                                <span className="font-medium leading-none">
                                                    {humanize(role.name)}
                                                </span>
                                                <span className="text-xs text-muted-foreground">
                                                    {role.permissions.length} hak akses
                                                </span>
                                            </span>
                                        </Label>
                                    );
                                })}
                            </div>
                        )}
                        <InputError message={errors.roles ?? errors['roles.0']} />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Hak akses tambahan</CardTitle>
                        <CardDescription>
                            Opsional. Beri hak akses di luar yang sudah dimiliki role.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2">
                        {groups.length === 0 && (
                            <p className="text-sm text-muted-foreground md:col-span-2">
                                Belum ada hak akses di database.
                            </p>
                        )}

                        {groups.map(([group, items]) => {
                            const selectable = items.filter((item) => !inheritedIds.has(item.id));
                            const allChecked =
                                selectable.length > 0 &&
                                selectable.every((item) => data.permissions.includes(item.id));

                            return (
                                <section key={group} className="rounded-lg border">
                                    <div className="flex items-center justify-between border-b px-4 py-2">
                                        <h3 className="text-sm font-medium">{humanize(group)}</h3>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            disabled={selectable.length === 0}
                                            onClick={() => toggleGroup(items, !allChecked)}
                                        >
                                            {allChecked ? 'Batalkan semua' : 'Pilih semua'}
                                        </Button>
                                    </div>

                                    <ul className="grid gap-1 p-2">
                                        {items.map((permission) => {
                                            const inherited = inheritedIds.has(permission.id);
                                            const id = `permission-${permission.id}`;

                                            return (
                                                <li key={permission.id}>
                                                    <Label
                                                        htmlFor={id}
                                                        className={cn(
                                                            'flex items-center gap-3 rounded-md px-2 py-1.5 font-normal',
                                                            inherited
                                                                ? 'cursor-not-allowed text-muted-foreground'
                                                                : 'cursor-pointer hover:bg-accent/50',
                                                        )}
                                                    >
                                                        <Checkbox
                                                            id={id}
                                                            checked={
                                                                inherited ||
                                                                data.permissions.includes(permission.id)
                                                            }
                                                            disabled={inherited}
                                                            onCheckedChange={(value) =>
                                                                togglePermission(permission.id, value === true)
                                                            }
                                                        />
                                                        <span className="flex-1 text-sm">
                                                            {permission.name}
                                                        </span>
                                                        {inherited && (
                                                            <Badge variant="secondary">Dari role</Badge>
                                                        )}
                                                    </Label>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </section>
                            );
                        })}
                    </CardContent>
                    {errors.permissions && (
                        <CardFooter>
                            <InputError message={errors.permissions} />
                        </CardFooter>
                    )}
                </Card>

                <div className="flex justify-end gap-3">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => reset()}
                        disabled={processing}
                    >
                        Atur ulang
                    </Button>
                    <Button type="submit" disabled={processing}>
                        {processing && <Loader2 className="size-4 animate-spin" />}
                        Buat akun
                    </Button>
                </div>
            </form>
        </>
    );
}