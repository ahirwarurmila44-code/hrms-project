<?php

namespace App\Repositories\Contracts;

interface DashboardRepositoryInterface
{
    public function getSuperAdminStatistics(): array;

    public function getRecentActivity(): array;
}