<?php

namespace App\Http\Controllers\Api\Dashboard\Services;

use App\Models\Department;
use App\Models\Employee;
use App\Models\Leave;
use Carbon\Carbon;

class HRDashboardService
{
    public function getData($user): array
    {
        $today = Carbon::today();

        $activeEmployees = Employee::query()
            ->where('status', 'active')
            ->count();

        $newEmployees = Employee::query()
            ->whereDate(
                'created_at',
                '>=',
                now()->startOfMonth()
            )
            ->count();

        $onLeaveToday = Leave::query()
            ->whereDate('start_date', '<=', $today)
            ->whereDate('end_date', '>=', $today)
            ->where('status', 'approved')
            ->count();

        $pendingLeaves = Leave::query()
            ->where('status', 'pending')
            ->count();

        return [
            'role' => 'hr',

            'stats' => [
                'active_employees' => $activeEmployees,
                'new_employees' => $newEmployees,
                'on_leave_today' => $onLeaveToday,
                'pending_leaves' => $pendingLeaves,
                'departments' => Department::count(),
            ],

            'quick_actions' => [
                'add_employee',
                'employee_directory',
                'leave_approvals',
                'attendance',
                'departments',
            ],
        ];
    }
}