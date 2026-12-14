<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\Users\CreateUserAction;
use App\Actions\Users\GetAssignableRolesAction;
use App\Http\Requests\Users\StoreUserRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

final class UserController extends Controller
{
    public function create(Request $request, GetAssignableRolesAction $assignableRoles): Response
    {
        return Inertia::render('menu-sidebar/users/create-user', [
            'roles' => $assignableRoles($request->user())
                ->map(fn (Role $role): array => [
                    'id' => $role->id,
                    'name' => $role->name,
                    'permissions' => $role->permissions->pluck('id')->values(),
                ])
                ->values(),
            'permissions' => Permission::query()
                ->where('guard_name', config('auth.defaults.guard'))
                ->orderBy('name')
                ->get(['id', 'name']),
        ]);
    }

    public function store(StoreUserRequest $request, CreateUserAction $createUser): RedirectResponse
    {
        $user = $createUser($request->validated());

        return to_route('users.create')->with(
            'success',
            "Akun {$user->name} berhasil dibuat. Email untuk mengatur password sudah dikirim ke {$user->email}.",
        );
    }
}