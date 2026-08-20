<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Employee;

class EmployeePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermission(
            'employees.view'
        );
    }

    public function view(
        User $user,
        Employee $employee
    ): bool {
        if ($user->hasRole('super_admin')) {
            return true;
        }

        if ($user->hasRole('hr')) {
            return true;
        }

        if ($user->hasRole('manager')) {
            return $employee->manager_id === $user->id;
        }

        return false;
    }

    public function create(User $user): bool
    {
        return $user->hasPermission(
            'employees.create'
        );
    }

    public function update(
        User $user,
        Employee $employee
    ): bool {
        return $user->hasPermission(
            'employees.update'
        );
    }

    public function delete(
        User $user,
        Employee $employee
    ): bool {
        return $user->hasPermission(
            'employees.delete'
        );
    }
}