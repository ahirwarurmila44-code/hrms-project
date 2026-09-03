<?php

namespace App\Http\Requests\Leave;

use Illuminate\Foundation\Http\FormRequest;

class UpdateLeaveRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'leave_type' => [
                'required',
                'integer',
                'exists:leave_types,id',
            ],

            'from_date' => [
                'required',
                'date',
                'after_or_equal:today',
            ],

            'to_date' => [
                'required',
                'date',
                'after_or_equal:from_date',
            ],

            'reason' => [
                'required',
                'string',
                'max:1000',
            ],
        ];
    }
}