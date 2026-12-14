import { Link } from '@inertiajs/react';
import { BanknoteIcon, BookOpen, CreditCard, FolderGit2, LayoutGrid, Store } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';
import { useAuthorization } from '@/hooks/use-authorization';
import posts from '@/routes/posts';
import pengaturanPembayaran from '@/routes/pengaturan-pembayaran';
import akunBank from '@/routes/akun-bank';
import pengaturanAplikasi from '@/routes/pengaturan-aplikasi';
import nasabah from '@/routes/nasabah';
import pengajuanPinjaman from '@/routes/pengajuan-pinjaman';

export function AppSidebar() {
    const { canAny } = useAuthorization();

    const mainNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            href: dashboard(),
            icon: LayoutGrid,
            permissions: canAny(['dashboard-access'])
        },
        {
            title: 'Pengajuan Pinjaman',
            href: pengajuanPinjaman.index(),
            icon: LayoutGrid,
            permissions: canAny(['nasabah-create'])
        },
        {
            title: 'Nasabah',
            href: nasabah.index(),
            icon: LayoutGrid,
            permissions: canAny(['nasabah-access'])
        },
        {
            title: 'Posts',
            href: posts.index(),
            icon: LayoutGrid,
            permissions: canAny(['example-datatable-access'])
        },
    ];

    const secondNavItems: NavItem[] = [
        {
            title: 'Pengaturan Pembayaran',
            href: pengaturanPembayaran.edit(),
            icon: CreditCard,
            permissions: canAny(['dashboard-access'])
        },
        {
            title: 'Pengaturan Aplikasi',
            href: pengaturanAplikasi.edit(),
            icon: Store,
            permissions: canAny(['dashboard-access'])
        },
        {
            title: 'Rekening Bank',
            href: akunBank.index(),
            icon: BanknoteIcon,
            permissions: canAny(['dashboard-access'])
        }
    ];

    const footerNavItems: NavItem[] = [
        {
            title: 'Repository',
            href: 'https://github.com/laravel/react-starter-kit',
            icon: FolderGit2,
        },
        {
            title: 'Documentation',
            href: 'https://laravel.com/docs/starter-kits#react',
            icon: BookOpen,
        },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} sidebargrouplabel={'Main Menu'} />
                <NavMain items={secondNavItems} sidebargrouplabel={'Pengaturan'} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
