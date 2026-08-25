<?php

namespace Database\Factories;

use App\Models\Department;
use App\Models\Designation;
use App\Models\Employee;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;

class EmployeeFactory extends Factory
{
    protected $model = Employee::class;

    public function definition(): array
    {
        $designation = Designation::query()
            ->inRandomOrder()
            ->first();

        return [
            'employee_code' => 'EMP-' . fake()->unique()->numberBetween(10000, 99999),

            'first_name' => fake()->firstName(),

            'last_name' => fake()->lastName(),

            'email' => fake()->unique()->safeEmail(),

            'phone' => fake()->numerify('9#########'),

            'gender' => fake()->randomElement([
                'Male',
                'Female',
                'Other',
            ]),

            'dob' => fake()
                ->dateTimeBetween('-50 years', '-20 years')
                ->format('Y-m-d'),

            'address' => fake()->address(),

            'department_id' => $designation?->department_id,

            'designation_id' => $designation?->id,

            'manager_id' => null,

            'joining_date' => fake()
                ->dateTimeBetween('-5 years', 'now')
                ->format('Y-m-d'),

            'status' => 'active',

            'photo' => null,

            'password' => Hash::make('password'),
        ];
    }
}