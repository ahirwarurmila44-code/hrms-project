<?php

namespace Database\Seeders;

use App\Models\LeaveType;
use Illuminate\Database\Seeder;

class LeaveTypeSeeder extends Seeder
{
    public function run(): void
    {
        $leaveTypes = [
            [
                'name' => 'Casual Leave',
                'code' => 'CL',
                'description' => 'Leave for personal or casual requirements',
                'days_allowed' => 12,
                'is_paid' => true,
                'status' => true,
            ],
            [
                'name' => 'Sick Leave',
                'code' => 'SL',
                'description' => 'Leave due to illness or medical reasons',
                'days_allowed' => 10,
                'is_paid' => true,
                'status' => true,
            ],
            [
                'name' => 'Earned Leave',
                'code' => 'EL',
                'description' => 'Earned/annual leave',
                'days_allowed' => 15,
                'is_paid' => true,
                'status' => true,
            ],
            [
                'name' => 'Unpaid Leave',
                'code' => 'UL',
                'description' => 'Leave without salary',
                'days_allowed' => 30,
                'is_paid' => false,
                'status' => true,
            ],
            [
                'name' => 'Maternity Leave',
                'code' => 'ML',
                'description' => 'Maternity leave',
                'days_allowed' => 180,
                'is_paid' => true,
                'status' => true,
            ],
        ];

        foreach ($leaveTypes as $leaveType) {
            LeaveType::updateOrCreate(
                [
                    'code' => $leaveType['code'],
                ],
                $leaveType
            );
        }
    }
}