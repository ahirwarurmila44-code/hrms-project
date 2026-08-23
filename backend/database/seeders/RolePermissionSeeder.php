<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        /*
        |--------------------------------------------------------------------------
        | Roles
        |--------------------------------------------------------------------------
        */

        $roles = [
            [
                'name' => 'Super Admin',
                'slug' => 'super_admin',
                'description' => 'Full system access',
            ],
            [
                'name' => 'HR',
                'slug' => 'hr',
                'description' => 'Human resource management access',
            ],
            [
                'name' => 'Manager',
                'slug' => 'manager',
                'description' => 'Manager level access',
            ],
            [
                'name' => 'Employee',
                'slug' => 'employee',
                'description' => 'Employee level access',
            ],
        ];

        foreach ($roles as $role) {
            Role::updateOrCreate(
                ['slug' => $role['slug']],
                $role
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Permissions
        |--------------------------------------------------------------------------
        */

        $permissions = [
            // Dashboard
            ['name' => 'View Dashboard', 'slug' => 'dashboard.view', 'module' => 'dashboard'],

            // Employees
            ['name' => 'View Employees', 'slug' => 'employees.view', 'module' => 'employees'],
            ['name' => 'Create Employee', 'slug' => 'employees.create', 'module' => 'employees'],
            ['name' => 'Update Employee', 'slug' => 'employees.update', 'module' => 'employees'],
            ['name' => 'Delete Employee', 'slug' => 'employees.delete', 'module' => 'employees'],

            // Departments
            ['name' => 'View Departments', 'slug' => 'departments.view', 'module' => 'departments'],
            ['name' => 'Create Department', 'slug' => 'departments.create', 'module' => 'departments'],
            ['name' => 'Update Department', 'slug' => 'departments.update', 'module' => 'departments'],
            ['name' => 'Delete Department', 'slug' => 'departments.delete', 'module' => 'departments'],

            // Attendance
            ['name' => 'View Attendance', 'slug' => 'attendance.view', 'module' => 'attendance'],
            ['name' => 'Manage Attendance', 'slug' => 'attendance.manage', 'module' => 'attendance'],
            ['name' => 'Mark Attendance', 'slug' => 'attendance.mark', 'module' => 'attendance'],

            // Leave
            ['name' => 'View Leave', 'slug' => 'leave.view', 'module' => 'leave'],
            ['name' => 'Apply Leave', 'slug' => 'leave.apply', 'module' => 'leave'],
            ['name' => 'Approve Leave', 'slug' => 'leave.approve', 'module' => 'leave'],
            ['name' => 'Reject Leave', 'slug' => 'leave.reject', 'module' => 'leave'],

            // Payroll
            ['name' => 'View Payroll', 'slug' => 'payroll.view', 'module' => 'payroll'],
            ['name' => 'Create Payroll', 'slug' => 'payroll.create', 'module' => 'payroll'],
            ['name' => 'Update Payroll', 'slug' => 'payroll.update', 'module' => 'payroll'],
            ['name' => 'Delete Payroll', 'slug' => 'payroll.delete', 'module' => 'payroll'],

            // Salary
            ['name' => 'View Salary Structure', 'slug' => 'salary.view', 'module' => 'salary'],
            ['name' => 'Manage Salary Structure', 'slug' => 'salary.manage', 'module' => 'salary'],

            // Reports
            ['name' => 'View Reports', 'slug' => 'reports.view', 'module' => 'reports'],
            ['name' => 'Export Reports', 'slug' => 'reports.export', 'module' => 'reports'],

            // Users
            ['name' => 'View Users', 'slug' => 'users.view', 'module' => 'users'],
            ['name' => 'Create Users', 'slug' => 'users.create', 'module' => 'users'],
            ['name' => 'Update Users', 'slug' => 'users.update', 'module' => 'users'],
            ['name' => 'Delete Users', 'slug' => 'users.delete', 'module' => 'users'],
        ];

        foreach ($permissions as $permission) {
            Permission::updateOrCreate(
                ['slug' => $permission['slug']],
                $permission
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Assign Permissions
        |--------------------------------------------------------------------------
        */

        $allPermissions = Permission::pluck('id');

        Role::where('slug', 'super_admin')
            ->first()
            ->permissions()
            ->sync($allPermissions);

        Role::where('slug', 'hr')
            ->first()
            ->permissions()
            ->sync(
                Permission::whereIn('slug', [
                    'dashboard.view',

                    'employees.view',
                    'employees.create',
                    'employees.update',
                    'employees.delete',

                    'departments.view',
                    'departments.create',
                    'departments.update',
                    'departments.delete',

                    'attendance.view',
                    'attendance.manage',

                    'leave.view',
                    'leave.approve',
                    'leave.reject',

                    'payroll.view',
                    'payroll.create',
                    'payroll.update',
                    'payroll.delete',

                    'salary.view',
                    'salary.manage',

                    'reports.view',
                    'reports.export',

                    'users.view',
                    'users.create',
                    'users.update',
                ])->pluck('id')
            );

        Role::where('slug', 'manager')
            ->first()
            ->permissions()
            ->sync(
                Permission::whereIn('slug', [
                    'dashboard.view',

                    'employees.view',

                    'attendance.view',

                    'leave.view',
                    'leave.approve',
                    'leave.reject',

                    'reports.view',
                ])->pluck('id')
            );

        Role::where('slug', 'employee')
            ->first()
            ->permissions()
            ->sync(
                Permission::whereIn('slug', [
                    'dashboard.view',

                    'attendance.view',
                    'attendance.mark',

                    'leave.view',
                    'leave.apply',

                    'salary.view',
                ])->pluck('id')
            );
    }
}