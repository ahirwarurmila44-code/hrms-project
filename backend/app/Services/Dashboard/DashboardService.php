<?php

namespace App\Services\Dashboard;

use App\Repositories\Contracts\DashboardRepositoryInterface;

class DashboardService
{
    public function __construct(
        protected DashboardRepositoryInterface $dashboardRepository
    ) {
    }

    /**
     * Get Super Admin dashboard data.
     */
    public function getSuperAdminDashboard(): array
    {
        return [
            'statistics' => $this->dashboardRepository
                ->getSuperAdminStatistics(),

            'recent_activity' => $this->dashboardRepository
                ->getRecentActivity(),
        ];
    }
}