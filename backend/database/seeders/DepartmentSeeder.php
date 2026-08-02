<?php

namespace Database\Seeders;

use App\Models\Department;
use Illuminate\Database\Seeder;

class DepartmentSeeder extends Seeder
{
    public function run(): void
    {
        $departments = [
            [
                'name' => 'Human Resources',
                'code' => 'HR',
                'description' => 'Handles recruitment and employee relations',
            ],
            [
                'name' => 'Information Technology',
                'code' => 'IT',
                'description' => 'Software development and infrastructure',
            ],
            [
                'name' => 'Finance',
                'code' => 'FIN',
                'description' => 'Accounts and finance',
            ],
            [
                'name' => 'Sales',
                'code' => 'SAL',
                'description' => 'Sales department',
            ],
            [
                'name' => 'Marketing',
                'code' => 'MKT',
                'description' => 'Marketing department',
            ],
            [
                'name' => 'Operations',
                'code' => 'OPS',
                'description' => 'Business operations',
            ],
            [
                'name' => 'Administration',
                'code' => 'ADM',
                'description' => 'Administration department',
            ],
        ];

        foreach ($departments as $department) {
            Department::create([
                'name' => $department['name'],
                'code' => $department['code'],
                'description' => $department['description'],
                'status' => true,
            ]);
        }
    }
}