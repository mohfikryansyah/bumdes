import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Head } from "@inertiajs/react";
import AjukanPinjaman from "./ajukan-pinjaman";


export default function PengajuanPinjamanPAGES() {
    return (
        <>
            <Head title='Pengajuan Pinjaman' />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <AjukanPinjaman  />
            </div>
        </>
    )
};