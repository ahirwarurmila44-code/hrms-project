<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class RoleFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => fake()->unique()->randomElement([
                'Super Admin',
                'HR Manager',
                'Manager',
                'Employee',
            ]),

            'slug' => fake()->unique()->slug(2),

            'description' => fake()->sentence(),

            'is_active' => true,
        ];
    }
}