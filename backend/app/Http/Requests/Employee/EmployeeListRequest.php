<?php

namespace App\Http\Requests\Employee;

use Illuminate\Foundation\Http\FormRequest;

class EmployeeListRequest extends FormRequest
{
    /**
     * Determine whether the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        // Later we will replace this with a Permission check.
        return true;
    }

    /**
     * Validation rules.
     */
    public function rules(): array
    {
        return [

            // Search keyword
            'search' => [
                'nullable',
                'string',
                'max:100'
            ],

            // Department ID
            'department' => [
                'nullable',
                'integer',
                'exists:departments,id'
            ],

            // Designation ID
            'designation' => [
                'nullable',
                'integer',
                'exists:designations,id'
            ],

            // Employee Status
            'status' => [
                'nullable',
                'boolean'
            ],

            // Sort Column
            'sort' => [
                'nullable',
                'string',
                'in:employee_code,first_name,joining_date,created_at'
            ],

            // Sort Direction
            'direction' => [
                'nullable',
                'in:asc,desc'
            ],

            // Records per page
            'per_page' => [
                'nullable',
                'integer',
                'min:5',
                'max:100'
            ],

            // Page Number
            'page' => [
                'nullable',
                'integer',
                'min:1'
            ],

            'direction' => 'nullable|in:asc,desc'

        ];
    }

    /**
     * Default values for missing query parameters.
     */
    protected function prepareForValidation(): void
    {
        $this->merge([

            'sort' => $this->sort ?? 'employee_code',

            'direction' => $this->direction ?? 'asc',

            'per_page' => $this->per_page ?? 10,

        ]);
    }

    /**
     * Custom validation messages.
     */
    public function messages(): array
    {
        return [

            'department.exists' => 'Selected department does not exist.',

            'designation.exists' => 'Selected designation does not exist.',

            'sort.in' => 'Invalid sorting column.',

            'direction.in' => 'Sort direction must be asc or desc.',

        ];
    }
}
