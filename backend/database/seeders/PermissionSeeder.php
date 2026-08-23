<?php

namespace Database\Seeders;

use App\Models\Permission;
use Illuminate\Database\Seeder;

class PermissionSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [

            // Employees
            [
                'name' => 'View Employees',
                'slug' => 'employees.view',
                'module' => 'employees',
            ],

            [
                'name' => 'Create Employees',
                'slug' => 'employees.create',
                'module' => 'employees',
            ],

            [
                'name' => 'Update Employees',
                'slug' => 'employees.update',
                'module' => 'employees',
            ],

            [
                'name' => 'Delete Employees',
                'slug' => 'employees.delete',
                'module' => 'employees',
            ],

            [
                'name' => 'Manage Employees',
                'slug' => 'employees.manage',
                'module' => 'employees',
            ],

            // Leave
            [
                'name' => 'View Leave',
                'slug' => 'leave.view',
                'module' => 'leave',
            ],

            [
                'name' => 'Apply Leave',
                'slug' => 'leave.apply',
                'module' => 'leave',
            ],

            [
                'name' => 'Approve Leave',
                'slug' => 'leave.approve',
                'module' => 'leave',
            ],

            // Payroll
            [
                'name' => 'View Payroll',
                'slug' => 'payroll.view',
                'module' => 'payroll',
            ],

            [
                'name' => 'Create Payroll',
                'slug' => 'payroll.create',
                'module' => 'payroll',
            ],

            // Reports
            [
                'name' => 'View Reports',
                'slug' => 'reports.view',
                'module' => 'reports',
            ],

            // Profile
            [
                'name' => 'View Profile',
                'slug' => 'profile.view',
                'module' => 'profile',
            ],

            [
                'name' => 'Update Profile',
                'slug' => 'profile.update',
                'module' => 'profile',
            ],
        ];

        foreach ($permissions as $permission) {

            Permission::updateOrCreate(
                [
                    'slug' => $permission['slug'],
                ],
                $permission
            );
        }
    }
}