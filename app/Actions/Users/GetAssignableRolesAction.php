<?php

declare(strict_types=1);

namespace App\Actions\Users;

use App\Enums\RoleName;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;
use Spatie\Permission\Models\Role;

/**
 * Daftar role yang boleh diberikan oleh $actor.
 * Hanya super-admin yang boleh memberikan role super-admin (mencegah privilege escalation).
 */
final class GetAssignableRolesAction
{
    /** @return Collection<int, Role> */
    public function __invoke(User $actor): Collection
    {
        return Role::query()
            ->where('guard_name', config('auth.defaults.guard'))
            ->when(
                ! $actor->hasRole(RoleName::SuperAdmin->value),
                fn ($query) => $query->where('name', '!=', RoleName::SuperAdmin->value),
            )
            ->with('permissions')
            ->orderBy('name')
            ->get();
    }
}