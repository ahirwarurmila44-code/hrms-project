<?php

namespace App\Repositories;

use App\Models\Department;
use App\Models\Employee;
use App\Models\LeaveRequest;
use App\Repositories\Contracts\DashboardRepositoryInterface;

class DashboardRepository implements DashboardRepositoryInterface
{
    /**
     * Get Super Admin dashboard statistics.
     */
    public function getSuperAdminStatistics(): array
    {
        /*
        |--------------------------------------------------------------------------
        | Employees
        |--------------------------------------------------------------------------
        */

        $totalEmployees = Employee::count();

        $employeesThisMonth = Employee::whereMonth(
            'created_at',
            now()->month
        )
            ->whereYear(
                'created_at',
                now()->year
            )
            ->count();

        /*
        |--------------------------------------------------------------------------
        | Departments
        |--------------------------------------------------------------------------
        */

        $totalDepartments = Department::count();

        /*
        |--------------------------------------------------------------------------
        | Pending Leaves
        |--------------------------------------------------------------------------
        */

        $pendingLeaves = LeaveRequest::where(
            'status',
            'pending'
        )->count();

        /*
        |--------------------------------------------------------------------------
        | Return Statistics
        |--------------------------------------------------------------------------
        */

        return [
            'employees' => [
                'total' => $totalEmployees,
                'monthly_change' => $employeesThisMonth,
            ],

            'departments' => [
                'total' => $totalDepartments,
                'description' => 'Across the organization',
            ],

            'pending_leaves' => [
                'total' => $pendingLeaves,
                'description' => 'Require approval',
            ],

            /*
            |--------------------------------------------------------------------------
            | Payroll
            |--------------------------------------------------------------------------
            |
            | We will connect this after checking your actual Payroll schema.
            |
            */

            'payroll' => [
                'amount' => 0,
                'formatted' => '₹0',
                'description' => 'Current month',
            ],
        ];
    }

    /**
     * Get recent system activity.
     */
    public function getRecentActivity(): array
    {
        /*
        |--------------------------------------------------------------------------
        | Temporary
        |--------------------------------------------------------------------------
        |
        | We will replace this with actual database activity.
        |
        */

        return [];
    }
}