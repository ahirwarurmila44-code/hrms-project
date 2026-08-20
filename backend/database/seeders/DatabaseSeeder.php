<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            RolePermissionSeeder::class,
        ]);


         $this->call([
            RoleSeeder::class,
        ]);
        $superAdminRole = Role::where(
            'slug',
            'super_admin'
        )->first();

        User::updateOrCreate(
            [
                'email' => 'admin@hrms.test',
            ],
            [
                'name' => 'Super Admin',
                'password' => Hash::make('password'),
                'role_id' => $superAdminRole->id,
                'is_active' => true,
            ]
        );
    }
}