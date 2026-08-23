<?php

namespace Database\Seeders;

use App\Models\Designation;
use Illuminate\Database\Seeder;

class DesignationSeeder extends Seeder
{
    public function run(): void
    {
        $designations = [
            [
                'name' => 'Software Developer',
                'code' => 'SD',
            ],
            [
                'name' => 'Senior Software Developer',
                'code' => 'SSD',
            ],
            [
                'name' => 'Team Lead',
                'code' => 'TL',
            ],
            [
                'name' => 'Project Manager',
                'code' => 'PM',
            ],
            [
                'name' => 'HR Executive',
                'code' => 'HRE',
            ],
            [
                'name' => 'Accountant',
                'code' => 'ACC',
            ],
            [
                'name' => 'Sales Executive',
                'code' => 'SE',
            ],
            [
                'name' => 'Marketing Executive',
                'code' => 'ME',
            ],
        ];

        foreach ($designations as $designation) {
            Designation::create([
                'name' => $designation['name'],
                'code' => $designation['code'],
                'description' => null,
                'status' => true,
            ]);
        }
    }
}