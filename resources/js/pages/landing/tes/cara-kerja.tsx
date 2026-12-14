const STEPS = [
    {
        no: '01',
        status: 'DIAJUKAN',
        title: 'Ajukan lewat aplikasi',
        desc: 'Isi tujuan pinjaman, luas lahan, dan nominal yang dibutuhkan. Tidak perlu datang ke kantor desa dulu.',
    },
    {
        no: '02',
        status: 'DIVERIFIKASI',
        title: 'Diverifikasi petugas',
        desc: 'Petugas BUMDes mengecek data dan kondisi lahan. Status bisa dipantau langsung dari akun Anda.',
    },
    {
        no: '03',
        status: 'DISETUJUI',
        title: 'Disetujui desa',
        desc: 'Setelah diverifikasi, pengajuan diputuskan. Anda menerima notifikasi beserta rincian cicilan.',
    },
    {
        no: '04',
        status: 'DICAIRKAN',
        title: 'Cair & mulai menggarap',
        desc: 'Dana cair ke rekening atau tunai di kantor desa. Cicilan mengikuti jadwal panen yang disepakati.',
    },
];

export default function CaraKerjaSection() {
    return (
        <section id="cara-kerja" className="bg-[#EAF0E2] py-24 sm:py-32">
            <div className="mx-auto max-w-6xl px-6 sm:px-10">
                <div className="max-w-xl">
                    <p className="text-sm font-semibold tracking-wide text-[#5E8C4A] uppercase">
                        Alur Pengajuan
                    </p>
                    <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1F3320] sm:text-4xl">
                        Empat tahap, dari ajukan sampai cair
                    </h2>
                </div>

                <div className="relative mt-16">
                    <div className="absolute top-6 left-6 hidden h-[calc(100%-3rem)] w-px bg-[#2F4A2A]/15 lg:block" />
                    <div className="grid gap-10 lg:grid-cols-4 lg:gap-6">
                        {STEPS.map((step) => (
                            <div key={step.no} className="relative pl-0 lg:pl-6">
                                <div className="mb-4 flex items-center gap-3">
                                    <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-[#2F4A2A] bg-[#EAF0E2] font-mono text-sm font-semibold text-[#2F4A2A]">
                                        {step.no}
                                    </span>
                                    <span className="rounded-full bg-[#2F4A2A]/10 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wide text-[#2F4A2A]">
                                        {step.status}
                                    </span>
                                </div>
                                <h3 className="font-serif text-lg font-semibold text-[#1F3320]">
                                    {step.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#3A4A38]">
                                    {step.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}