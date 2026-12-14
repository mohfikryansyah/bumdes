<?php

declare(strict_types=1);

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

final class SetPasswordNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(
        #[\SensitiveParameter] private readonly string $token,
    ) {}

    /** @return list<string> */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $url = route('password.reset', [
            'token' => $this->token,
            'email' => $notifiable->getEmailForPasswordReset(),
        ]);

        $expire = (int) config('auth.passwords.'.config('auth.defaults.passwords').'.expire');

        return (new MailMessage)
            ->subject('Akun Anda sudah dibuat. Atur password Anda')
            ->greeting("Halo, {$notifiable->name}!")
            ->line('Administrator telah membuat akun untuk Anda di '.config('app.name').'.')
            ->line('Klik tombol di bawah untuk menentukan password Anda sendiri.')
            ->action('Atur password', $url)
            ->line("Tautan ini berlaku selama {$expire} menit. Jika sudah kedaluwarsa, gunakan \"Lupa password\" di halaman login.")
            ->line('Jika Anda tidak merasa memiliki akun ini, abaikan email ini.');
    }
}