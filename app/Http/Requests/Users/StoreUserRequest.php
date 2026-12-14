<?php

declare(strict_types=1);

namespace App\Http\Requests\Users;

use App\Actions\Users\GetAssignableRolesAction;
use App\Enums\RoleName;
use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

final class StoreUserRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->hasAnyRole([
            RoleName::SuperAdmin->value,
            RoleName::Admin->value,
        ]) ?? false;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'name' => trim((string) $this->input('name')),
            'email' => Str::lower(trim((string) $this->input('email'))),
        ]);
    }

    /** @return array<string, list<mixed>> */
    public function rules(): array
    {
        $assignableRoleIds = app(GetAssignableRolesAction::class)($this->user())
            ->pluck('id')
            ->all();

        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email:rfc', 'max:255', Rule::unique(User::class, 'email')],
            'roles' => ['required', 'array', 'min:1'],
            'roles.*' => ['integer', 'distinct', Rule::in($assignableRoleIds)],
            'permissions' => ['nullable', 'array'],
            'permissions.*' => [
                'integer',
                'distinct',
                Rule::exists(config('permission.table_names.permissions'), 'id')
                    ->where('guard_name', config('auth.defaults.guard')),
            ],
        ];
    }

    /** @return array<string, string> */
    public function attributes(): array
    {
        return [
            'name' => 'nama',
            'email' => 'email',
            'roles' => 'role',
            'roles.*' => 'role',
            'permissions' => 'hak akses',
            'permissions.*' => 'hak akses',
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'roles.required' => 'Pilih minimal satu role.',
            'roles.min' => 'Pilih minimal satu role.',
            'roles.*.in' => 'Role yang dipilih tidak dapat Anda berikan.',
        ];
    }
}