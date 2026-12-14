<?php

declare(strict_types=1);

namespace App\Listeners;

use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Contracts\Auth\MustVerifyEmail;

/**
 * User yang berhasil mengatur password lewat tautan email membuktikan bahwa
 * ia memiliki akses ke email tersebut, jadi tidak perlu verifikasi email lagi.
 * Laravel meng-auto-discover listener ini lewat type-hint pada handle().
 */
final class MarkEmailAsVerifiedOnPasswordReset
{
    public function handle(PasswordReset $event): void
    {
        $user = $event->user;

        if ($user instanceof MustVerifyEmail && ! $user->hasVerifiedEmail()) {
            $user->markEmailAsVerified();
        }
    }
}