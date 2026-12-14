import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import { ArrowRight, Sprout } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface HeroSectionProps {
    appName?: string;
}

const STATS = [
    { value: '1.240', label: 'Petani terbantu', suffix: '' },
    { value: '8,4', label: 'Disalurkan ke warga', suffix: ' M' },
    { value: '42', label: 'Desa bergabung', suffix: '' },
];

export default function HeroSection({ appName = 'BUMDes' }: HeroSectionProps) {
    const heroRef = useRef<HTMLDivElement>(null);
    const [offset, setOffset] = useState(0);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mq.matches);

        if (mq.matches) return;

        let ticking = false;

        const onScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                setOffset(window.scrollY);
                ticking = false;
            });
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const layer = (factor: number) =>
        reducedMotion
            ? undefined
            : { transform: `translate3d(0, ${offset * factor}px, 0)` };

    return (
        <section
            ref={heroRef}
            className="relative flex min-h-screen flex-col overflow-hidden bg-linear-to-b from-[#DCEBE0] via-[#EEF3E6] to-[#F1F5EC]"
        >
            {/* Langit & matahari — lapisan paling lambat */}
            <div
                className="pointer-events-none absolute inset-0"
                style={layer(0.08)}
            >
                <div className="absolute top-16 right-[12%] size-40 rounded-full bg-[radial-gradient(circle,#F4D687_0%,rgba(244,214,135,0.15)_70%)] blur-[2px] sm:size-56" />
                <svg
                    className="absolute top-24 left-[8%] h-10 w-24 text-white/70 sm:top-32 sm:left-[15%]"
                    style={{
                        animation: reducedMotion
                            ? undefined
                            : 'drift 40s linear infinite',
                    }}
                    viewBox="0 0 120 40"
                    fill="currentColor"
                >
                    <ellipse cx="30" cy="24" rx="26" ry="12" />
                    <ellipse cx="60" cy="16" rx="20" ry="10" />
                    <ellipse cx="85" cy="24" rx="18" ry="9" />
                </svg>
                <svg
                    className="absolute top-40 right-[28%] h-6 w-16 text-white/50 sm:top-52"
                    style={{
                        animation: reducedMotion
                            ? undefined
                            : 'drift 55s linear infinite reverse',
                    }}
                    viewBox="0 0 120 40"
                    fill="currentColor"
                >
                    <ellipse cx="30" cy="24" rx="26" ry="12" />
                    <ellipse cx="65" cy="18" rx="22" ry="10" />
                </svg>
            </div>

            {/* Perbukitan jauh — pelan */}
            {/* <div
                className="pointer-events-none absolute inset-x-0 bottom-[30%] h-[45%] bg-[#B8CDB0]"
                style={{
                    clipPath:
                        'polygon(0% 60%, 8% 45%, 18% 55%, 30% 35%, 42% 50%, 55% 30%, 68% 48%, 80% 38%, 92% 52%, 100% 42%, 100% 100%, 0% 100%)',
                    ...layer(0.14),
                }}
            /> */}

            {/* Terasering tengah */}
            {/* <div
                className="pointer-events-none absolute inset-x-0 bottom-[8%] h-[55%] bg-[#8FB07A]"
                style={{
                    clipPath:
                        'polygon(0% 45%, 100% 30%, 100% 45%, 88% 45%, 88% 58%, 72% 58%, 72% 70%, 54% 70%, 54% 80%, 36% 80%, 36% 88%, 18% 88%, 18% 95%, 0% 95%)',
                    ...layer(0.22),
                }}
            /> */}

            {/* Sawah bertingkat depan, dengan garis air memantul */}
            <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%]"
                style={layer(0.32)}
            >
                <div
                    className="absolute inset-0 bg-linear-to-t from-[#5E8C4A] to-[#eff4e8]"
                    style={{
                        clipPath:
                            'polygon(0% 35%, 100% 15%, 100% 100%, 0% 100%)',
                    }}
                />
            </div>

            {/* Rumpun padi depan — paling cepat */}
            {/* <div
                className="pointer-events-none absolute inset-x-0 -bottom-2 h-28 sm:h-36"
                style={layer(0.46)}
            >
                <svg
                    viewBox="0 0 1200 140"
                    className="h-full w-full text-[#3D6B3F]"
                    preserveAspectRatio="none"
                >
                    {Array.from({ length: 26 }).map((_, i) => {
                        const x = (i / 25) * 1200 + (i % 2 === 0 ? 8 : -8);
                        return (
                            <path
                                key={i}
                                d={`M${x} 140 C ${x - 14} 90, ${x - 6} 60, ${x} 20 C ${x + 6} 60, ${x + 14} 90, ${x} 140 Z`}
                                fill="currentColor"
                                opacity={0.55 + (i % 3) * 0.15}
                            />
                        );
                    })}
                </svg>
            </div> */}

            {/* Konten */}
            <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pt-28 pb-40 sm:px-10">
                <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#3D6B3F]/20 bg-white/60 px-4 py-1.5 text-sm font-medium text-[#2F4A2A] backdrop-blur-sm">
                    <Sprout className="size-4" />
                    Layanan Pinjaman Modal Usaha Tani
                </div>

                <h1 className="max-w-3xl font-serif text-4xl leading-[1.05] font-semibold tracking-tight text-[#1F3320] sm:text-6xl">
                    Modal untuk menggarap sawah,{' '}
                    <span className="text-[#5E8C4A] italic">
                        bukan untuk menunggu.
                    </span>
                </h1>

                <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#3A4A38]">
                    {appName} menyalurkan pinjaman bagi warga desa untuk
                    menggarap sawah, membeli bibit, alat, dan ternak — dikelola
                    desa, untuk desa, dengan proses yang bisa dipantau setiap
                    saat.
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <Button
                        asChild
                        size="lg"
                        className="h-12 bg-[#2F4A2A] px-6 text-base hover:bg-[#243D20]"
                    >
                        <Link href="/pinjaman/ajukan">
                            Ajukan Pinjaman
                            <ArrowRight className="ml-1 size-4" />
                        </Link>
                    </Button>
                    <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="h-12 border-[#2F4A2A]/30 bg-white/50 px-6 text-base text-[#2F4A2A] backdrop-blur-sm hover:bg-white/80"
                    >
                        <a href="#layanan">Lihat Program Pinjaman</a>
                    </Button>
                </div>
            </div>

            {/* Statistik kepercayaan */}
            <div className="relative z-10 border-t border-white/40 bg-white/50 backdrop-blur-sm">
                <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-[#2F4A2A]/10 px-6 py-6 sm:px-10">
                    {STATS.map((stat) => (
                        <div
                            key={stat.label}
                            className="px-2 text-center sm:px-6 sm:text-left"
                        >
                            <p className="font-mono text-2xl font-semibold text-[#1F3320] sm:text-3xl">
                                {stat.value}
                                <span className="text-base text-[#5E8C4A]">
                                    {stat.suffix}
                                </span>
                            </p>
                            <p className="mt-1 text-xs text-[#3A4A38] sm:text-sm">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                @keyframes drift {
                    from { transform: translateX(-10%); }
                    to { transform: translateX(110%); }
                }
            `}</style>
        </section>
    );
}
