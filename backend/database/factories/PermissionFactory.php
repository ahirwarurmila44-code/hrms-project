<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class PermissionFactory extends Factory
{
    public function definition(): array
    {
        $module = fake()->randomElement([
            'employees',
            'departments',
            'designations',
            'attendance',
            'leave',
            'payroll',
            'documents',
            'users',
        ]);

        $action = fake()->randomElement([
            'view',
            'create',
            'edit',
            'delete',
        ]);

        return [
            'name' => ucfirst($action) . ' '
                . ucfirst($module),

            'slug' => $module . '.' . $action,

            'module' => $module,

            'description' => fake()->sentence(),
        ];
    }
}