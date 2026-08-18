<?php

namespace App\Policies;

use App\Models\PayrollRun;
use App\Models\User;

class PayrollPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermission(
            'payroll.view'
        );
    }

    public function create(User $user): bool
    {
        return $user->hasPermission(
            'payroll.create'
        );
    }

    public function update(
        User $user,
        PayrollRun $payrollRun
    ): bool {
        return $user->hasPermission(
            'payroll.update'
        );
    }

    public function delete(
        User $user,
        PayrollRun $payrollRun
    ): bool {
        return $user->hasPermission(
            'payroll.delete'
        );
    }
}