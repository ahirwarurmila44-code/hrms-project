<?php

namespace App\Http\Requests\Employee;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateEmployeeRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'department_id'=>'required|exists:departments,id',

            'designation_id'=>'required|exists:designations,id',

            'first_name'=>'required|string|max:100',

            'last_name'=>'required|string|max:100',

            'email'=>'required|email|unique:employees,email,'.$this->employee->id,

            'phone'=>'required|unique:employees,phone,'.$this->employee->id,

            'gender'=>'required|in:Male,Female,Other',

            'dob'=>'required|date',

            'joining_date'=>'required|date',

            'status'=>'boolean',

            'address'=>'nullable|string',

            'photo'=>'nullable|image|mimes:jpg,jpeg,png|max:2048'

        ];
    }
}
