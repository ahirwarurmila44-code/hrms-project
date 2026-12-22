<?php

namespace App\Services;

use App\Models\Department;
use App\Models\Employee;
use App\Models\Leave;
use App\Models\PayrollRun;
use Carbon\Carbon;

class DashboardService
{
    public function getDashboardData(): array
    {
        $today = Carbon::today();

        return [
            'stats' => $this->getStats($today),

            'attendance' => $this->getAttendanceOverview($today),

            'departments' => $this->getDepartmentOverview(),

            'recent_employees' => $this->getRecentEmployees(),

            'pending_approvals' => $this->getPendingApprovals(),

            'payroll' => $this->getPayrollSummary(),
        ];
    }

    /**
     * Dashboard KPI statistics.
     */
    private function getStats(Carbon $today): array
    {
        $totalEmployees = Employee::query()
            ->where('status', 'active')
            ->count();

        $onLeaveToday = Leave::query()
            ->where('status', 'approved')
            ->whereDate('from_date', '<=', $today)
            ->whereDate('to_date', '>=', $today)
            ->count();

        $pendingLeaves = Leave::query()
            ->where('status', 'pending')
            ->count();

        $totalDepartments = Department::query()->count();

        return [
            'total_employees' => $totalEmployees,
            'on_leave_today' => $onLeaveToday,
            'pending_leaves' => $pendingLeaves,
            'total_departments' => $totalDepartments,
        ];
    }

    /**
     * Attendance overview.
     *
     * This method will be connected to your actual
     * attendance table once we confirm its columns.
     */
    private function getAttendanceOverview(Carbon $today): array
    {
        return [
            'today' => [
                'present' => 0,
                'absent' => 0,
                'late' => 0,
                'on_leave' => Leave::query()
                    ->where('status', 'approved')
                    ->whereDate('from_date', '<=', $today)
                    ->whereDate('to_date', '>=', $today)
                    ->count(),
            ],

            'weekly' => [],
        ];
    }

    /**
     * Department employee distribution.
     */
    private function getDepartmentOverview(): array
    {
        return Department::query()
            ->withCount([
                'employees' => function ($query) {
                    $query->where('status', 'active');
                },
            ])
            ->orderByDesc('employees_count')
            ->get()
            ->map(function ($department) {
                return [
                    'id' => $department->id,
                    'name' => $department->name,
                    'employees' => $department->employees_count,
                ];
            })
            ->values()
            ->toArray();
    }

    /**
     * Recently added employees.
     */
    private function getRecentEmployees(): array
    {
        return Employee::query()
            ->with([
                'department',
                'designation',
            ])
            ->where('status', 'active')
            ->latest('created_at')
            ->limit(5)
            ->get()
            ->map(function ($employee) {
                return [
                    'id' => $employee->id,

                    'name' => $employee->first_name . ' ' . $employee->last_name,

                    'employee_code' => $employee->employee_code,

                    'department' => $employee->department?->name,

                    'designation' => $employee->designation?->name,

                    'joining_date' => $employee->joining_date?->format('Y-m-d'),

                    'status' => $employee->status,
                ];
            })
            ->toArray();
    }

    /**
     * Pending HR approvals.
     */
    private function getPendingApprovals(): array
    {
        return [
            'leave_requests' => Leave::query()
                ->where('status', 'pending')
                ->count(),

            'attendance_corrections' => 0,

            'payroll_review' => 0,

            'employee_verification' => 0,
        ];
    }

    /**
     * Payroll summary.
     *
     * Keep this compatible with your current payroll_runs
     * structure using period_start / period_end.
     */
    private function getPayrollSummary(): array
    {
        $latestRun = PayrollRun::query()
            ->latest('period_end')
            ->first();

        return [
            'latest_run' => $latestRun ? [
                'id' => $latestRun->id,
                'run_number' => $latestRun->run_number,
                'period_start' => $latestRun->period_start?->format('Y-m-d'),
                'period_end' => $latestRun->period_end?->format('Y-m-d'),
                'status' => $latestRun->status,
            ] : null,
        ];
    }
}