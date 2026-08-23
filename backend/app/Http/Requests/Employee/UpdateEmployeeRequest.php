<?php

namespace App\Http\Requests\Employee;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateEmployeeRequest extends FormRequest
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
     */
    public function rules(): array
    {
        // Get employee ID from route:
        // /api/employees/{id}
        $employeeId = $this->route('id');

        return [

            'department_id' => [
                'required',
                'exists:departments,id',
            ],

            'designation_id' => [
                'required',
                'exists:designations,id',
            ],

            'first_name' => [
                'required',
                'string',
                'max:100',
            ],

            'last_name' => [
                'required',
                'string',
                'max:100',
            ],

            'email' => [
                'required',
                'email',
                Rule::unique('employees', 'email')
                    ->ignore($employeeId),
            ],

            'phone' => [
                'required',
                'string',
                Rule::unique('employees', 'phone')
                    ->ignore($employeeId),
            ],

            'gender' => [
                'required',
                'in:Male,Female,Other',
            ],

            'dob' => [
                'required',
                'date',
            ],

            'joining_date' => [
                'required',
                'date',
            ],

            'status' => [
                'required',
                'in:active,inactive',
            ],

            'address' => [
                'nullable',
                'string',
            ],

            'manager_id' => [
                'nullable',
                'exists:employees,id',
            ],

            'photo' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png',
                'max:2048',
            ],

        ];
    }
}