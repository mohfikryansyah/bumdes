import type { Auth } from '@/types/auth';
import { PengaturanAplikasi } from '@/types/pengaturan-aplikasi';

declare module 'react' {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            sidebarOpen: boolean;
            [key: string]: unknown;
            pengaturanAplikasi: PengaturanAplikasi | null;
        };
    }
}
