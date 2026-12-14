import { Sprout, Tractor, Wheat } from 'lucide-react';

const PROGRAM = [
    {
        icon: Sprout,
        title: 'Garap Sawah',
        desc: 'Modal untuk olah lahan, bibit, dan pupuk dari tanam hingga panen.',
        plafon: 'Rp 2 – 15 juta',
        tenor: '4–8 bulan, jatuh tempo saat panen',
    },
    {
        icon: Tractor,
        title: 'Alat & Bibit Pertanian',
        desc: 'Pembelian alat tani, mesin pompa air, atau bibit unggul bersertifikat.',
        plafon: 'Rp 3 – 25 juta',
        tenor: '6–12 bulan, cicilan bulanan',
    },
    {
        icon: Wheat,
        title: 'Ternak & Palawija',
        desc: 'Modal usaha ternak kecil atau tanam palawija di luar musim padi.',
        plafon: 'Rp 2 – 10 juta',
        tenor: '3–6 bulan, cicilan bulanan',
    },
];

export default function LayananSection() {
    return (
        <section id="layanan" className="bg-[#F1F5EC] py-24 sm:py-32">
            <div className="mx-auto max-w-6xl px-6 sm:px-10">
                <div className="max-w-xl">
                    <p className="text-sm font-semibold tracking-wide text-[#5E8C4A] uppercase">
                        Program Pinjaman
                    </p>
                    <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1F3320] sm:text-4xl">
                        Disesuaikan dengan musim tanam
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#3A4A38]">
                        Setiap program punya plafon dan tenor yang mengikuti siklus panen, bukan
                        jadwal cicilan bank pada umumnya.
                    </p>
                </div>

                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {PROGRAM.map((item) => (
                        <div
                            key={item.title}
                            className="group relative flex flex-col rounded-2xl border border-[#2F4A2A]/10 bg-white p-7 transition-all hover:-translate-y-1 hover:border-[#2F4A2A]/25 hover:shadow-[0_20px_40px_-24px_rgba(31,51,32,0.35)]"
                        >
                            <div className="flex size-11 items-center justify-center rounded-xl bg-[#2F4A2A]/10 text-[#2F4A2A]">
                                <item.icon className="size-5" />
                            </div>
                            <h3 className="mt-5 font-serif text-xl font-semibold text-[#1F3320]">
                                {item.title}
                            </h3>
                            <p className="mt-2 flex-1 text-sm leading-relaxed text-[#3A4A38]">
                                {item.desc}
                            </p>
                            <div className="mt-6 space-y-1.5 border-t border-[#2F4A2A]/10 pt-4 font-mono text-xs text-[#3A4A38]">
                                <div className="flex justify-between">
                                    <span className="text-[#5E8C4A]">Plafon</span>
                                    <span className="font-medium text-[#1F3320]">{item.plafon}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[#5E8C4A]">Tenor</span>
                                    <span className="text-right font-medium text-[#1F3320]">
                                        {item.tenor}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}