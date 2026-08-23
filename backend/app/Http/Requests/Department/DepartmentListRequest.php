<?php

namespace App\Http\Requests\Department;

use Illuminate\Foundation\Http\FormRequest;

class DepartmentListRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [

            'search' => [
                'nullable',
                'string',
                'max:100',
            ],

            'page' => [
                'nullable',
                'integer',
                'min:1',
            ],

            'per_page' => [
                'nullable',
                'integer',
                'min:1',
                'max:100',
            ],

            'sort' => [
                'nullable',
                'in:name,status,created_at',
            ],

            'direction' => [
                'nullable',
                'in:asc,desc',
            ],

        ];
    }

    protected function prepareForValidation(): void
    {
        $this->merge([

            'page' =>
                $this->page ?? 1,

            'per_page' =>
                $this->per_page ?? 10,

            'sort' =>
                $this->sort ?? 'name',

            'direction' =>
                $this->direction ?? 'asc',

        ]);
    }
}