<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class LeaveTypeFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => fake()->randomElement([
                'Casual Leave',
                'Sick Leave',
                'Earned Leave',
                'Annual Leave',
                'Unpaid Leave',
            ]),

            'code' => fake()->unique()->bothify('LV-###'),

            'days_per_year' => fake()->numberBetween(5, 30),

            'description' => fake()->sentence(),

            'is_paid' => fake()->boolean(80),

            'is_active' => true,
        ];
    }
}