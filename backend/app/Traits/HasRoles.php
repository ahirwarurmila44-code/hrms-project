<?php

namespace App\Traits;

trait HasRoles
{
    public function hasRole(string|array $roles): bool
    {
        if (!$this->role) {
            return false;
        }

        if ($this->role->slug === 'super_admin') {
            return true;
        }

        $roles = is_array($roles)
            ? $roles
            : [$roles];

        return in_array(
            $this->role->slug,
            $roles,
            true
        );
    }

    public function isSuperAdmin(): bool
    {
        return $this->role?->slug === 'super_admin';
    }
}