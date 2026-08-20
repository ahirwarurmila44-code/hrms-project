<?php

namespace App\Policies;

use App\Models\Leave;
use App\Models\User;

class LeavePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermission(
            'leave.view'
        );
    }

    public function create(User $user): bool
    {
        return $user->hasPermission(
            'leave.apply'
        );
    }

    public function approve(
        User $user,
        Leave $leave
    ): bool {
        return $user->hasPermission(
            'leave.approve'
        );
    }

    public function reject(
        User $user,
        Leave $leave
    ): bool {
        return $user->hasPermission(
            'leave.reject'
        );
    }
}