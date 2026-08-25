<?php

namespace Database\Factories;

use App\Models\Department;
use App\Models\Designation;
use Illuminate\Database\Eloquent\Factories\Factory;

class DesignationFactory extends Factory
{
    protected $model = Designation::class;

    public function definition(): array
    {
        return [
            'department_id' => Department::query()
                ->inRandomOrder()
                ->value('id'),

            'name' => fake()->jobTitle(),

            'code' => 'DES-' . fake()->numberBetween(100, 999),

            'description' => fake()->sentence(),

            'status' => true,
        ];
    }
}