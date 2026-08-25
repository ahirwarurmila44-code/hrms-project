<?php

namespace Database\Seeders;

use App\Models\Department;
use App\Models\Designation;
use Illuminate\Database\Seeder;
use RuntimeException;

class DesignationSeeder extends Seeder
{
    public function run(): void
    {
        $departments = Department::pluck('id', 'code');

        $designations = [
            [
                'name' => 'Software Developer',
                'code' => 'SD',
                'department_code' => 'IT',
            ],
            [
                'name' => 'Senior Software Developer',
                'code' => 'SSD',
                'department_code' => 'IT',
            ],
            [
                'name' => 'Team Lead',
                'code' => 'TL',
                'department_code' => 'IT',
            ],
            [
                'name' => 'Project Manager',
                'code' => 'PM',
                'department_code' => 'IT',
            ],
            [
                'name' => 'HR Executive',
                'code' => 'HRE',
                'department_code' => 'HR',
            ],
            [
                'name' => 'Accountant',
                'code' => 'ACC',
                'department_code' => 'FIN',
            ],
            [
                'name' => 'Sales Executive',
                'code' => 'SE',
                'department_code' => 'SAL',
            ],
            [
                'name' => 'Marketing Executive',
                'code' => 'ME',
                'department_code' => 'MKT',
            ],
        ];

        foreach ($designations as $designation) {

            $departmentId = $departments->get(
                $designation['department_code']
            );

            if (!$departmentId) {
                throw new RuntimeException(
                    "Department with code '{$designation['department_code']}' not found."
                );
            }

            Designation::updateOrCreate(
                [
                    'code' => $designation['code'],
                ],
                [
                    'department_id' => $departmentId,
                    'name' => $designation['name'],
                    'description' => null,
                    'status' => true,
                ]
            );
        }
    }
}