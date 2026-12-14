<?php

namespace App\Http\Requests\PengaturanAplikasi;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdatePengaturanAplikasiRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'nama'  => 'required|string|max:255',
            'logo'           => 'nullable|image|mimes:jpeg,jpg,png|max:2048',
            'alamat_bumdes'  => 'nullable|string|max:255',
            'no_telp'        => 'nullable|string|max:15',
            'email'          => 'nullable|email|max:255',
            'media_sosial'   => 'nullable|string|max:255',
        ];
    }
}
