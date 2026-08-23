<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            [
                'name' => 'Super Admin',
                'slug' => 'super_admin',
                'description' =>
                    'Full system access',
            ],

            [
                'name' => 'HR Admin',
                'slug' => 'hr_admin',
                'description' =>
                    'HR administration',
            ],

            [
                'name' => 'HR Manager',
                'slug' => 'hr_manager',
                'description' =>
                    'HR management',
            ],

            [
                'name' => 'Manager',
                'slug' => 'manager',
                'description' =>
                    'Department manager',
            ],

            [
                'name' => 'Employee',
                'slug' => 'employee',
                'description' =>
                    'Regular employee',
            ],
        ];

        foreach ($roles as $role) {

            Role::updateOrCreate(
                [
                    'slug' => $role['slug'],
                ],
                $role
            );
        }
    }
}