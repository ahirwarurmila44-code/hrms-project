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
<<<<<<< HEAD
        $this->call([
            RoleSeeder::class,
            PermissionSeeder::class,
=======
<<<<<<< HEAD
        // User::factory(10)->create();

        // User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);

        //  $this->call([
        //     DepartmentSeeder::class,
        //     DesignationSeeder::class,
        // ]);

         $this->call([
            RoleSeeder::class,
            DepartmentSeeder::class,
            DesignationSeeder::class,
=======
        $this->call([
            RoleSeeder::class,
            PermissionSeeder::class,
>>>>>>> origin/main
>>>>>>> feature/Employees
        ]);

        $this->assignPermissions();

        $adminRole = Role::where(
            'slug',
            'super_admin'
        )->first();

        User::updateOrCreate(
            [
                'email' =>
                    'admin@hrms.test',
            ],
            [
                'name' => 'System Admin',
                'password' =>
                    Hash::make('password'),
                'role_id' =>
                    $adminRole->id,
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