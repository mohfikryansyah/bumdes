import AppLayout from "@/layouts/app-layout";
import FormDataDiriNasabah from "@/pages/menu-sidebar/nasabah/partials/form-data-diri-nasabah";
import { BreadcrumbItem } from "@/types";
import { Nasabah } from "@/types/nasabah";
import { Head } from "@inertiajs/react";


export default function NasabahCREATE({ nasabah }: { nasabah?: Nasabah }) {
    return (
        <>
            <Head title='' />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <FormDataDiriNasabah nasabah={nasabah} />
            </div>
        </>
    )
};