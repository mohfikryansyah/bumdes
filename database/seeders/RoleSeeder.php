<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $superAdminRole = Role::create(['name' => 'super-admin']);
        $adminRole = Role::create(['name' => 'admin']);
        $nasabahRole = Role::create(['name' => 'nasabah']);
        $pengawasRole = Role::create(['name' => 'pengawas']);
        $direkturRole = Role::create(['name' => 'direktur']);

        $superAdminRole->syncPermissions(Permission::all());
        $adminRole->syncPermissions([
            'dashboard-access'
        ]);

        $nasabahRole->syncPermissions([
            'dashboard-access',
            'nasabah-update',
        ]);

        $calonNasabahRole = Role::create(['name' => 'calon-nasabah']);
        $calonNasabahRole->syncPermissions([
            'dashboard-access',
            'nasabah-create',
            'nasabah-update',
        ]);
    }
}
