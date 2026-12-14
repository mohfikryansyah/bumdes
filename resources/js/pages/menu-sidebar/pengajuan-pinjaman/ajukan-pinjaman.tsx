import { Link } from '@inertiajs/react';
import { BadgeCheck, Clock, ShieldCheck, UserRound } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { edit } from '@/routes/profile';
import nasabahRoute from '@/routes/nasabah';

const KEUNGGULAN = [
    { ikon: Clock, teks: 'Sekitar 5 menit' },
    { ikon: ShieldCheck, teks: 'Data Anda aman' },
    { ikon: BadgeCheck, teks: 'Cukup diisi sekali' },
] as const;

function IlustrasiKartuNasabah() {
    return (
        <div className="relative mx-auto w-full max-w-xs" aria-hidden="true">
            <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-2xl bg-primary/15" />

            <div className="relative space-y-5 rounded-2xl border bg-card p-5 shadow-sm">
                <div className="flex items-center gap-4">
                    <span className="grid size-14 shrink-0 place-content-center rounded-full bg-primary/10 text-primary">
                        <UserRound className="size-7" />
                    </span>
                    <div className="flex-1 space-y-2">
                        <div className="h-3 w-3/4 rounded-full bg-foreground/15" />
                        <div className="h-2.5 w-1/2 rounded-full bg-muted-foreground/20" />
                    </div>
                </div>

                <div className="space-y-2.5">
                    <div className="h-2.5 w-full rounded-full bg-muted" />
                    <div className="h-2.5 w-5/6 rounded-full bg-muted" />
                    <div className="h-2.5 w-2/3 rounded-full bg-muted" />
                </div>

                <div className="flex items-center justify-between border-t pt-4">
                    <div className="h-2.5 w-1/3 rounded-full bg-muted" />
                    <span className="flex items-center gap-1.5 text-xs font-medium text-primary">
                        <BadgeCheck className="size-4" />
                        Data nasabah
                    </span>
                </div>
            </div>
        </div>
    );
}

export default function AjukanPinjaman() {
    return (
        <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
            <section
                aria-labelledby="judul-ajakan"
                className="grid flex-1 items-center gap-10 rounded-2xl border bg-primary/5 p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14"
            >
                <div className="order-2 space-y-6 text-center lg:order-1 lg:text-left">
                    <div className="space-y-4">
                        <h1 id="judul-ajakan" className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            Ayo isi data dulu untuk mengajukan pinjaman
                        </h1>
                        <p className="mx-auto max-w-md text-pretty text-muted-foreground lg:mx-0">
                            Data nasabah diperlukan agar pengajuan Anda bisa diperiksa dan diproses lebih cepat. Setelah selesai, Anda bisa langsung mengajukan pinjaman.
                        </p>
                    </div>

                    <Button asChild size="lg" className="h-12 px-8 text-base">
                        <Link href={nasabahRoute.create()}>Isi data nasabah</Link>
                    </Button>

                    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground lg:justify-start">
                        {KEUNGGULAN.map(({ ikon: Ikon, teks }) => (
                            <li key={teks} className="flex items-center gap-2">
                                <Ikon className="size-4 text-primary" aria-hidden="true" />
                                {teks}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="order-1 lg:order-2">
                    <IlustrasiKartuNasabah />
                </div>
            </section>
        </div>
    );
}