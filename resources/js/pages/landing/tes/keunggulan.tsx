import { CalendarClock, HandCoins, QrCode, ShieldCheck } from 'lucide-react';

const KEUNGGULAN = [
    {
        icon: HandCoins,
        title: 'Bunga gotong royong',
        desc: 'Bunga ditetapkan musyawarah desa, jauh di bawah bunga pinjaman perorangan.',
    },
    {
        icon: CalendarClock,
        title: 'Cicilan mengikuti panen',
        desc: 'Jadwal angsuran disesuaikan dengan waktu panen, bukan tanggal kalender yang kaku.',
    },
    {
        icon: QrCode,
        title: 'Bisa dipantau kapan saja',
        desc: 'Status pengajuan, sisa cicilan, dan riwayat pembayaran bisa dicek langsung dari akun.',
    },
    {
        icon: ShieldCheck,
        title: 'Diawasi desa',
        desc: 'Dikelola BUMDes dan diawasi pemerintah desa, dana kembali untuk warga desa sendiri.',
    },
];

export default function KeunggulanSection() {
    return (
        <section id="keunggulan" className="bg-[#F1F5EC] py-24 sm:py-32">
            <div className="mx-auto max-w-6xl px-6 sm:px-10">
                <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                    <div>
                        <p className="text-sm font-semibold tracking-wide text-[#5E8C4A] uppercase">
                            Kenapa Lewat BUMDes
                        </p>
                        <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1F3320] sm:text-4xl">
                            Dikelola desa,
                            <br />
                            untuk warga desa.
                        </h2>
                        <p className="mt-5 max-w-md text-base leading-relaxed text-[#3A4A38]">
                            Setiap rupiah yang berputar kembali menjadi modal untuk warga lain.
                            Tidak ada biaya tersembunyi, dan setiap keputusan bisa dipertanggungjawabkan.
                        </p>
                    </div>

                    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
                        {KEUNGGULAN.map((item) => (
                            <div key={item.title} className="flex gap-4">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#2F4A2A]/10 text-[#2F4A2A]">
                                    <item.icon className="size-5" />
                                </div>
                                <div>
                                    <h3 className="font-serif text-base font-semibold text-[#1F3320]">
                                        {item.title}
                                    </h3>
                                    <p className="mt-1.5 text-sm leading-relaxed text-[#3A4A38]">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}