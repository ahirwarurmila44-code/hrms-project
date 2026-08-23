<?php

namespace App\Http\Requests\Department;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateDepartmentRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Validation rules.
     */
    public function rules(): array
    {
        $departmentId = $this->route('id');

        return [
            'name' => [
                'required',
                'string',
                'min:2',
                'max:100',
                Rule::unique('departments', 'name')
                    ->ignore($departmentId),
            ],

            'code' => [
                'required',
                'string',
                'min:2',
                'max:20',
                Rule::unique('departments', 'code')
                    ->ignore($departmentId),
            ],

            'description' => [
                'nullable',
                'string',
                'max:500',
            ],

            /*
             * Database:
             * 1 = Active
             * 0 = Inactive
             */
            'status' => [
                'required',
                'integer',
                'in:0,1',
            ],
        ];
    }

    /**
     * Custom validation messages.
     */
    public function messages(): array
    {
        return [
            'name.required' =>
                'Department name is required.',

            'name.unique' =>
                'Department name already exists.',

            'code.required' =>
                'Department code is required.',

            'code.unique' =>
                'Department code already exists.',

            'status.required' =>
                'Department status is required.',

            'status.integer' =>
                'Department status must be 0 or 1.',

            'status.in' =>
                'Department status must be either Active or Inactive.',
        ];
    }
}