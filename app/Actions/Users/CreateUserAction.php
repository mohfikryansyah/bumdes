<?php

declare(strict_types=1);

namespace App\Actions\Users;

use App\Models\User;
use App\Notifications\SetPasswordNotification;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;

final class CreateUserAction
{
    /**
     * @param  array{name: string, email: string, roles: list<int>, permissions?: list<int>|null}  $data
     */
    public function __invoke(array $data): User
    {
        $user = DB::transaction(function () use ($data): User {
            $user = User::create([
                'name' => $data['name'],
                'email' => $data['email'],
                // Placeholder acak (di-hash oleh cast 'hashed'). Tidak pernah dibagikan;
                // user menentukan password sendiri lewat tautan email.
                'password' => Str::random(64),
            ]);

            $user->syncRoles($data['roles']);
            $user->syncPermissions($data['permissions'] ?? []);

            return $user;
        });

        // I/O (email) sengaja di luar transaksi database.
        $user->notify(new SetPasswordNotification(Password::createToken($user)));

        return $user;
    }
}