<?php

namespace App\Http\Controllers\Api\Dashboard\Services;

use App\Models\Employee;
use App\Models\Leave;
use Carbon\Carbon;

class EmployeeDashboardService
{
    public function getData($user): array
    {
        $employee = Employee::query()
            ->where('id', $user->id)
            ->with([
                'department',
            ])
            ->first();

        if (!$employee) {
            return [
                'role' => 'employee',
                'employee' => null,
                'stats' => [],
            ];
        }

        $pendingLeaves = Leave::query()
            ->where('employee_id', $employee->id)
            ->where('status', 'pending')
            ->count();

        $approvedLeaves = Leave::query()
            ->where('employee_id', $employee->id)
            ->where('status', 'approved')
            ->count();

        $currentYearLeaves = Leave::query()
            ->where('employee_id', $employee->id)
            ->whereYear('from_date', Carbon::now()->year)
            ->where('status', 'approved')
            ->get();

        $leaveDays = $currentYearLeaves->sum(function ($leave) {
            return Carbon::parse($leave->start_date)
                ->diffInDays(
                    Carbon::parse($leave->end_date)
                ) + 1;
        });

        return [
            'role' => 'employee',

            'employee' => $employee,

            'stats' => [
                'pending_leaves' => $pendingLeaves,
                'approved_leaves' => $approvedLeaves,
                'leave_days_used' => $leaveDays,
            ],

            'quick_actions' => [
                'apply_leave',
                'attendance',
                'payslips',
                'profile',
            ],
        ];
    }
}