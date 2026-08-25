<?php

namespace Database\Factories;

use App\Models\Department;
use Illuminate\Database\Eloquent\Factories\Factory;

class DepartmentFactory extends Factory
{
    protected $model = Department::class;

    public function definition(): array
    {
        return [
            'name' => fake()->company(),
            'code' => 'DEP-' . fake()->numberBetween(100, 999),
            'description' => fake()->sentence(),
            'status' => true,
        ];
    }
}