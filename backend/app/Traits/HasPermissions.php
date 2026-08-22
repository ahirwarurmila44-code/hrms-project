<?php

namespace App\Traits;

trait HasPermissions
{
    public function hasPermission(
        string $permission
    ): bool {

        if ($this->isSuperAdmin()) {
            return true;
        }

        if (!$this->role) {
            return false;
        }

        return $this->role
            ->permissions
            ->contains('slug', $permission);
    }

    public function hasAnyPermission(
        array $permissions
    ): bool {

        foreach ($permissions as $permission) {

            if ($this->hasPermission($permission)) {
                return true;
            }
        }

        return false;
    }

    public function hasAllPermissions(
        array $permissions
    ): bool {

        foreach ($permissions as $permission) {

            if (!$this->hasPermission($permission)) {
                return false;
            }
        }

        return true;
    }
}