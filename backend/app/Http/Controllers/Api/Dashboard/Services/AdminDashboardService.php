<?php

namespace App\Http\Controllers\Api\Dashboard\Services;

use App\Models\Department;
use App\Models\Employee;
use App\Models\Leave;
use App\Models\PayrollRun;
use Carbon\Carbon;

class AdminDashboardService
{
    public function getData($user): array
    {
        $today = Carbon::today();

        $totalEmployees = Employee::query()->count();

        $activeEmployees = Employee::query()
            ->where('status', 'active')
            ->count();

        $inactiveEmployees = Employee::query()
            ->where('status', '!=', 'active')
            ->count();

        $totalDepartments = Department::query()->count();

        $onLeaveToday = Leave::query()
            ->whereDate('from_date', '<=', $today)
            ->whereDate('to_date', '>=', $today)
            ->where('status', 'approved')
            ->count();

        $pendingLeaves = Leave::query()
            ->where('status', 'pending')
            ->count();

        $latestPayroll = PayrollRun::query()
            ->latest('period_end')
            ->first();

        return [
            'role' => 'admin',

            'stats' => [
                'total_employees' => $totalEmployees,
                'active_employees' => $activeEmployees,
                'inactive_employees' => $inactiveEmployees,
                'total_departments' => $totalDepartments,
                'on_leave_today' => $onLeaveToday,
                'pending_leaves' => $pendingLeaves,
            ],

            'payroll' => [
                'latest_run' => $latestPayroll,
            ],

            'quick_actions' => [
                'add_employee',
                'manage_employees',
                'manage_departments',
                'leave_approvals',
                'payroll',
            ],
        ];
    }
}