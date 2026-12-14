import AppLogoIcon from '@/components/app-logo-icon';
import { usePage } from '@inertiajs/react';

export default function AppLogo() {
    const { pengaturanAplikasi } = usePage().props;
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-md overflow-hidden bg-sidebar-primary text-sidebar-primary-foreground">
                {pengaturanAplikasi?.logo ? (
                    <img
                        src={'/storage/' + pengaturanAplikasi.logo}
                        alt={pengaturanAplikasi.nama}
                        className="size-full object-contain"
                    />
                ) : (
                    <AppLogoIcon className="size-5 fill-current text-white dark:text-black" />
                )}
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">
                    {pengaturanAplikasi?.nama ?? 'Bumdes Kami'}
                </span>
            </div>
        </>
    );
}
