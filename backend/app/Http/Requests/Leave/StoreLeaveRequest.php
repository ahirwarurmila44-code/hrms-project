<?php

namespace App\Http\Requests\Leave;

use Illuminate\Foundation\Http\FormRequest;

class StoreLeaveRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'leave_type_id' => [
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

    public function messages(): array
    {
        return [
            'leave_type_id.required' => 'Please select a leave type.',
            'leave_type_id.exists' => 'Selected leave type is invalid.',

            'from_date.required' => 'Please select the start date.',
            'from_date.after_or_equal' => 'Start date cannot be before today.',

            'to_date.required' => 'Please select the end date.',
            'to_date.after_or_equal' => 'End date must be after or equal to the start date.',

            'reason.required' => 'Please enter a reason for leave.',
        ];
    }
}