<?php

namespace App\Http\Requests\Payroll;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePayrollRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'employee_id' => [
                'sometimes',
                'required',
                'integer',
                'exists:employees,id',
            ],

            'month' => [
                'sometimes',
                'required',
                'integer',
                'between:1,12',
            ],

            'year' => [
                'sometimes',
                'required',
                'integer',
                'min:2020',
                'max:2100',
            ],

            'basic_salary' => [
                'sometimes',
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
                'sometimes',
                'required',
                'integer',
                'min:0',
            ],

            'present_days' => [
                'sometimes',
                'required',
                'integer',
                'min:0',
            ],

            'paid_days' => [
                'sometimes',
                'required',
                'integer',
                'min:0',
            ],

            'payment_date' => [
                'nullable',
                'date',
            ],

            'status' => [
                'sometimes',
                'in:draft,processed,paid,cancelled',
            ],

            'remarks' => [
                'nullable',
                'string',
                'max:2000',
            ],
        ];
    }
}