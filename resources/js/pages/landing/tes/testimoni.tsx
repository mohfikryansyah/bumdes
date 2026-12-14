const TESTIMONI = [
    {
        nama: 'Pak Sutrisno',
        peran: 'Petani padi, 0,8 Ha',
        kutipan:
            'Dulu saya pinjam ke tengkulak dan bunganya berat sekali. Sekarang lewat BUMDes, cicilan baru mulai setelah panen selesai.',
    },
    {
        nama: 'Bu Marlina',
        peran: 'Petani sayur & palawija',
        kutipan:
            'Pengajuannya gampang, tinggal isi dari HP. Status pinjaman juga bisa saya cek sendiri tanpa harus bolak-balik ke kantor desa.',
    },
    {
        nama: 'Pak Ridwan',
        peran: 'Peternak & petani padi',
        kutipan:
            'Bunganya jelas dari awal, tidak ada biaya tambahan yang muncul belakangan. Prosesnya juga diawasi langsung oleh desa.',
    },
];

export default function TestimoniSection() {
    return (
        <section id="testimoni" className="bg-[#EAF0E2] py-24 sm:py-32">
            <div className="mx-auto max-w-6xl px-6 sm:px-10">
                <div className="max-w-xl">
                    <p className="text-sm font-semibold tracking-wide text-[#5E8C4A] uppercase">
                        Cerita Petani
                    </p>
                    <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1F3320] sm:text-4xl">
                        Dipercaya warga desa
                    </h2>
                </div>

                <div className="mt-14 grid gap-6 lg:grid-cols-3">
                    {TESTIMONI.map((t) => (
                        <figure
                            key={t.nama}
                            className="flex flex-col justify-between rounded-2xl border border-[#2F4A2A]/10 bg-white p-7"
                        >
                            <blockquote className="font-serif text-lg leading-relaxed text-[#1F3320]">
                                &ldquo;{t.kutipan}&rdquo;
                            </blockquote>
                            <figcaption className="mt-6 border-t border-[#2F4A2A]/10 pt-4">
                                <p className="text-sm font-semibold text-[#1F3320]">{t.nama}</p>
                                <p className="text-xs text-[#5E8C4A]">{t.peran}</p>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}