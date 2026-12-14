import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
<<<<<<< HEAD
import { useAppearance } from '@/hooks/use-appearance';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
=======
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';
>>>>>>> template/main

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
<<<<<<< HEAD
    const { appearance, updateAppearance } = useAppearance();
    return (
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-sidebar-border/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex flex-1 items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <SidebarTrigger className="-ml-1" />
                    <Breadcrumbs breadcrumbs={breadcrumbs} />
                </div>
                <Button
                    type="button"
                    onClick={() =>
                        updateAppearance(
                            appearance === 'light' ? 'dark' : 'light',
                        )
                    }
                >
                    <span
                        className={cn(
                            'h-2.5 w-2.5 rounded-full',
                            appearance === 'light'
                                ? 'bg-primary-foreground'
                                : 'bg-secondary',
                        )}
                    />
                    {appearance === 'light' ? 'Mode Terang' : 'Mode Gelap'}
                </Button>
=======
    return (
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-sidebar-border/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
>>>>>>> template/main
            </div>
        </header>
    );
}
