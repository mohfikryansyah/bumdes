import { Head, usePage } from '@inertiajs/react';
import HeroSection from './tes/hero-section';
import LayananSection from './tes/layanan';
import FooterSection from './tes/footer';
import Navbar from './tes/navbar';
import CaraKerjaSection from './tes/cara-kerja';
import KeunggulanSection from './tes/keunggulan';
import TestimoniSection from './tes/testimoni';

export default function Welcome() {
    const { pengaturanAplikasi } = usePage().props;

    const appName = pengaturanAplikasi?.nama ?? 'BUMDes';
    const logoUrl = pengaturanAplikasi?.logo ? `/storage/${pengaturanAplikasi.logo}` : null;

    return (
        <>
            <Head title={`${appName} — Pinjaman Modal Usaha Tani`}>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="font-sans text-[#1F3320] [font-family:'Plus_Jakarta_Sans',ui-sans-serif,system-ui] [&_.font-serif]:[font-family:'Fraunces',ui-serif,serif] [&_.font-mono]:[font-family:'JetBrains_Mono',ui-monospace,monospace]">
                <Navbar appName={appName} logoUrl={logoUrl} />
                <main>
                    <HeroSection appName={appName} />
                    <LayananSection />
                    <CaraKerjaSection />
                    <KeunggulanSection />
                    <TestimoniSection />
                    {/* <CtaSection appName={appName} /> */}
                </main>
                <FooterSection
                    appName={appName}
                    alamat={pengaturanAplikasi?.alamat_bumdes}
                    noTelp={pengaturanAplikasi?.no_telp}
                    email={pengaturanAplikasi?.email}
                    mediaSosial={pengaturanAplikasi?.media_sosial}
                />
            </div>
        </>
    );
}