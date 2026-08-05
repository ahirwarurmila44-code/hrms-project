<?php

namespace App\Http\Requests\Employee;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreEmployeeRequest extends FormRequest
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
            'employee_code'=>'required|unique:employees,employee_code',

            'department_id'=>'required|exists:departments,id',

            'designation_id'=>'required|exists:designations,id',

            'first_name'=>'required|string|max:100',

            'last_name'=>'required|string|max:100',

            'email'=>'required|email|unique:employees,email',

            'phone'=>'required|unique:employees,phone',

            'gender'=>'required|in:Male,Female,Other',

            'dob'=>'required|date',

            'joining_date'=>'required|date',

            'status'=>'required|in:active,inactive',

            'address'=>'nullable|string',

            'photo'=>'nullable|image|mimes:jpg,jpeg,png|max:2048',

            'password' => 'required|string|min:8|confirmed',
        ];
    }

    public function messages()
    {
        return [

            'department_id.required'=>'Department is required.',

            'designation_id.required'=>'Designation is required.',

            'photo.image'=>'Upload a valid image.',

            'photo.max'=>'Photo size must not exceed 2MB.'
        ];
    }
}
