import { Mail, MapPin, Phone } from 'lucide-react';

interface FooterSectionProps {
    appName?: string;
    alamat?: string | null;
    noTelp?: string | null;
    email?: string | null;
    mediaSosial?: string | null;
}

export default function FooterSection({
    appName = 'BUMDes',
    alamat,
    noTelp,
    email,
    mediaSosial,
}: FooterSectionProps) {
    return (
        <footer className="bg-[#17281A] py-16">
            <div className="mx-auto max-w-6xl px-6 sm:px-10">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                        <p className="font-serif text-xl font-semibold text-[#F1F5EC]">{appName}</p>
                        <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#9DB398]">
                            Pinjaman modal usaha tani yang dikelola desa, untuk warga desa.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <p className="text-xs font-semibold tracking-wide text-[#9DB398] uppercase">
                            Kontak
                        </p>
                        {alamat && (
                            <div className="flex items-start gap-2.5 text-sm text-[#C9D9C4]">
                                <MapPin className="mt-0.5 size-4 shrink-0 text-[#7FAE5D]" />
                                <span>{alamat}</span>
                            </div>
                        )}
                        {noTelp && (
                            <div className="flex items-center gap-2.5 text-sm text-[#C9D9C4]">
                                <Phone className="size-4 shrink-0 text-[#7FAE5D]" />
                                <span>{noTelp}</span>
                            </div>
                        )}
                        {email && (
                            <div className="flex items-center gap-2.5 text-sm text-[#C9D9C4]">
                                <Mail className="size-4 shrink-0 text-[#7FAE5D]" />
                                <span>{email}</span>
                            </div>
                        )}
                    </div>

                    {mediaSosial && (
                        <div className="space-y-3">
                            <p className="text-xs font-semibold tracking-wide text-[#9DB398] uppercase">
                                Media Sosial
                            </p>
                            <p className="text-sm leading-relaxed text-[#C9D9C4]">{mediaSosial}</p>
                        </div>
                    )}
                </div>

                <div className="mt-12 border-t border-white/10 pt-6 text-xs text-[#7A8F76]">
                    © {new Date().getFullYear()} {appName}. Dikelola oleh Badan Usaha Milik Desa.
                </div>
            </div>
        </footer>
    );
}