import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
    appName?: string;
    logoUrl?: string | null;
}

const LINKS = [
    { href: '#layanan', label: 'Program' },
    { href: '#cara-kerja', label: 'Cara Kerja' },
    { href: '#keunggulan', label: 'Keunggulan' },
    { href: '#testimoni', label: 'Cerita Petani' },
];

export default function Navbar({ appName = 'BUMDes', logoUrl }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'border-b border-[#2F4A2A]/10 bg-[#F1F5EC]/90 backdrop-blur-md'
                    : 'border-b border-transparent bg-transparent'
            }`}
        >
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-10">
                <a href="#" className="flex items-center gap-2.5">
                    {logoUrl ? (
                        <img src={logoUrl} alt={appName} className="size-8 rounded-md object-cover" />
                    ) : (
                        <span className="flex size-8 items-center justify-center rounded-md bg-[#2F4A2A] font-serif text-sm font-semibold text-white">
                            {appName.charAt(0)}
                        </span>
                    )}
                    <span className="font-serif text-lg font-semibold text-[#1F3320]">{appName}</span>
                </a>

                <nav className="hidden items-center gap-8 md:flex">
                    {LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-[#3A4A38] transition-colors hover:text-[#1F3320]"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="hidden items-center gap-3 md:flex">
                    <Button asChild variant="ghost" className="text-[#2F4A2A] hover:bg-[#2F4A2A]/10 hover:text-[#1F3320]">
                        <Link href="/login">Masuk</Link>
                    </Button>
                    <Button asChild className="bg-[#2F4A2A] hover:bg-[#243D20]">
                        <Link href="/pinjaman/ajukan">Ajukan Pinjaman</Link>
                    </Button>
                </div>

                <button
                    onClick={() => setOpen((v) => !v)}
                    className="flex size-9 items-center justify-center rounded-md text-[#1F3320] md:hidden"
                    aria-label={open ? 'Tutup menu' : 'Buka menu'}
                >
                    {open ? <X className="size-5" /> : <Menu className="size-5" />}
                </button>
            </div>

            {open && (
                <div className="border-t border-[#2F4A2A]/10 bg-[#F1F5EC] px-6 py-4 md:hidden">
                    <nav className="flex flex-col gap-4">
                        {LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="text-sm font-medium text-[#3A4A38]"
                            >
                                {link.label}
                            </a>
                        ))}
                        <div className="mt-2 flex flex-col gap-2">
                            <Button asChild variant="outline" className="border-[#2F4A2A]/30">
                                <Link href="/login">Masuk</Link>
                            </Button>
                            <Button asChild className="bg-[#2F4A2A] hover:bg-[#243D20]">
                                <Link href="/pinjaman/ajukan">Ajukan Pinjaman</Link>
                            </Button>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}