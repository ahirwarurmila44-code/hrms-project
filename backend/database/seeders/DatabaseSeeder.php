<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        /*
        |--------------------------------------------------------------------------
        | Master Data
        |--------------------------------------------------------------------------
        */

        $this->call([
            DepartmentSeeder::class,
            DesignationSeeder::class,
            PermissionSeeder::class,
            RoleSeeder::class,
            LeaveTypeSeeder::class,
        ]);

        /*
        |--------------------------------------------------------------------------
        | Employees
        |--------------------------------------------------------------------------
        */

        \App\Models\Employee::factory()
            ->count(20)
            ->create();

        /*
        |--------------------------------------------------------------------------
        | Attendance
        |--------------------------------------------------------------------------
        */

        $this->call([
            AttendanceSeeder::class,
        ]);

        /*
        |--------------------------------------------------------------------------
        | Leave Requests
        |--------------------------------------------------------------------------
        */

        $this->call([
            LeaveRequestSeeder::class,
        ]);

        /*
        |--------------------------------------------------------------------------
        | Payroll
        |--------------------------------------------------------------------------
        */

        $this->call([
            PayrollSeeder::class,
        ]);

        /*
        |--------------------------------------------------------------------------
        | Employee Documents
        |--------------------------------------------------------------------------
        */

        $this->call([
            EmployeeDocumentSeeder::class,
        ]);

        /*
        |--------------------------------------------------------------------------
        | Permissions
        |--------------------------------------------------------------------------
        */

        $this->assignPermissions();

        /*
        |--------------------------------------------------------------------------
        | Admin User
        |--------------------------------------------------------------------------
        */

        $adminRole = Role::where(
            'slug',
            'super_admin'
        )->firstOrFail();

        $adminEmployee = \App\Models\Employee::findOrFail(1);

        User::updateOrCreate(
            [
                'email' => 'admin@hrms.test',
            ],
            [
                'name' => 'System Admin',
                'password' => Hash::make('password'),
                'role_id' => $adminRole->id,
                'employee_id' => $adminEmployee->id,
                'is_active' => true,
            ]
        );
    }

    private function assignPermissions(): void
    {
        $allPermissions =
            Permission::pluck('id');

        Role::where(
            'slug',
            'super_admin'
        )->first()
                ?->permissions()
            ->sync($allPermissions);

        $hrAdmin =
            Role::where(
                'slug',
                'hr_admin'
            )->first();

        $hrAdmin?->permissions()->sync(
            Permission::whereIn(
                'slug',
                [
                    'employees.view',
                    'employees.create',
                    'employees.update',
                    'employees.delete',
                    'employees.manage',
                    'leave.view',
                    'leave.approve',
                    'payroll.view',
                    'payroll.create',
                    'reports.view',
                ]
            )->pluck('id')
        );

        $manager =
            Role::where(
                'slug',
                'manager'
            )->first();

        $manager?->permissions()->sync(
            Permission::whereIn(
                'slug',
                [
                    'employees.view',
                    'leave.view',
                    'leave.approve',
                    'reports.view',
                ]
            )->pluck('id')
        );

        $employee =
            Role::where(
                'slug',
                'employee'
            )->first();

        $employee?->permissions()->sync(
            Permission::whereIn(
                'slug',
                [
                    'profile.view',
                    'profile.update',
                    'leave.view',
                    'leave.apply',
                ]
            )->pluck('id')
        );
    }
}