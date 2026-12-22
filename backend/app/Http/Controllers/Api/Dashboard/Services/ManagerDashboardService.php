<?php

namespace App\Http\Controllers\Api\Dashboard\Services;

use App\Models\Employee;
use App\Models\Leave;
use Carbon\Carbon;

class ManagerDashboardService
{
    public function getData($user): array
    {
        $manager = Employee::query()
            ->where('user_id', $user->id)
            ->first();

        if (!$manager) {
            return [
                'role' => 'manager',
                'stats' => [],
                'team' => [],
            ];
        }

        $team = Employee::query()
            ->where('manager_id', $manager->id)
            ->where('status', 'active');

        $teamEmployeeIds = (clone $team)
            ->pluck('id');

        $onLeaveToday = Leave::query()
            ->whereIn('employee_id', $teamEmployeeIds)
            ->whereDate('start_date', '<=', Carbon::today())
            ->whereDate('end_date', '>=', Carbon::today())
            ->where('status', 'approved')
            ->count();

        $pendingLeaves = Leave::query()
            ->whereIn('employee_id', $teamEmployeeIds)
            ->where('status', 'pending')
            ->count();

        return [
            'role' => 'manager',

            'stats' => [
                'team_members' => $team->count(),
                'on_leave_today' => $onLeaveToday,
                'pending_leaves' => $pendingLeaves,
            ],

            'team' => Employee::query()
                ->whereIn('id', $teamEmployeeIds)
                ->with([
                    'department',
                ])
                ->latest()
                ->limit(10)
                ->get(),

            'quick_actions' => [
                'team',
                'leave_approvals',
                'attendance',
            ],
        ];
    }
}