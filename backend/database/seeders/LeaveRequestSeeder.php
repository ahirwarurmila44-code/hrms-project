<?php

namespace Database\Seeders;

use App\Models\Employee;
use App\Models\LeaveRequest;
use App\Models\LeaveType;
use App\Models\User;
use Illuminate\Database\Seeder;

class LeaveRequestSeeder extends Seeder
{
    public function run(): void
    {
        $employees = Employee::pluck('id');
        $leaveTypes = LeaveType::pluck('id');

        if ($employees->isEmpty()) {
            $this->command->warn(
                'No employees found. Leave request seeding skipped.'
            );

            return;
        }

        if ($leaveTypes->isEmpty()) {
            $this->command->warn(
                'No leave types found. Leave request seeding skipped.'
            );

            return;
        }

        /*
        |--------------------------------------------------------------------------
        | Get users who can approve leave
        |--------------------------------------------------------------------------
        */

        $approvers = User::whereHas(
            'role',
            function ($query) {
                $query->whereIn('slug', [
                    'super_admin',
                    'hr_admin',
                    'manager',
                ]);
            }
        )->pluck('id');

        $records = [];

        /*
        |--------------------------------------------------------------------------
        | Create 10 leave requests
        |--------------------------------------------------------------------------
        */

        for ($i = 0; $i < 10; $i++) {

            $startDate = fake()->dateTimeBetween(
                'now',
                '+3 months'
            );

            $totalDays = fake()->numberBetween(
                1,
                5
            );

            $endDate = (clone $startDate)
                ->modify("+{$totalDays} days");

            $status = fake()->randomElement([
                'pending',
                'pending',
                'approved',
                'rejected',
            ]);

            $approvedBy = null;
            $approvedAt = null;
            $rejectionReason = null;

            if (
                in_array($status, [
                    'approved',
                    'rejected',
                ])
                && $approvers->isNotEmpty()
            ) {
                $approvedBy = $approvers->random();
                $approvedAt = fake()->dateTimeBetween(
                    $startDate,
                    'now'
                );
            }

            if ($status === 'rejected') {
                $rejectionReason = fake()->sentence();
            }

            $records[] = [
                'employee_id' => $employees->random(),

                'leave_type_id' => $leaveTypes->random(),

                'start_date' => $startDate->format('Y-m-d'),

                'end_date' => $endDate->format('Y-m-d'),

                'total_days' => $totalDays,

                'reason' => fake()->sentence(),

                'status' => $status,

                'approved_by' => $approvedBy,

                'approved_at' => $approvedAt,

                'rejection_reason' => $rejectionReason,

                'created_at' => now(),

                'updated_at' => now(),
            ];
        }

        LeaveRequest::insert($records);

        $this->command->info(
            count($records)
            . ' leave requests created.'
        );
    }
}