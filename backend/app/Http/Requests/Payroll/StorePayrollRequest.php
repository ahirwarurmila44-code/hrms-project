<?php

namespace App\Http\Requests\Payroll;

use Illuminate\Foundation\Http\FormRequest;

class StorePayrollRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'employee_id' => [
                'required',
                'integer',
                'exists:employees,id',
            ],

            'month' => [
                'required',
                'integer',
                'between:1,12',
            ],

            'year' => [
                'required',
                'integer',
                'min:2020',
                'max:2100',
            ],

            'basic_salary' => [
                'required',
                'numeric',
                'min:0',
            ],

            'allowances' => [
                'nullable',
                'numeric',
                'min:0',
            ],

            'deductions' => [
                'nullable',
                'numeric',
                'min:0',
            ],

            'working_days' => [
                'required',
                'integer',
                'min:0',
            ],

            'present_days' => [
                'required',
                'integer',
                'min:0',
                'lte:working_days',
            ],

            'paid_days' => [
                'required',
                'integer',
                'min:0',
                'lte:working_days',
            ],

            'payment_date' => [
                'nullable',
                'date',
            ],

            'status' => [
                'nullable',
                'in:draft,processed,paid,cancelled',
            ],

            'remarks' => [
                'nullable',
                'string',
                'max:2000',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'employee_id.exists' =>
                'Selected employee does not exist.',

            'month.between' =>
                'Month must be between 1 and 12.',

            'present_days.lte' =>
                'Present days cannot exceed working days.',

            'paid_days.lte' =>
                'Paid days cannot exceed working days.',
        ];
    }
}