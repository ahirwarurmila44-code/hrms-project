<?php

namespace App\Http\Controllers;

use App\Services\Dashboard\DashboardService;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function __construct(
        protected DashboardService $dashboardService
    ) {
    }

    /**
     * Super Admin Dashboard.
     */
    public function superAdmin(): JsonResponse
    {
        return response()->json([
            'success' => true,

            'message' =>
                'Super Admin dashboard fetched successfully.',

            'data' =>
                $this->dashboardService
                    ->getSuperAdminDashboard(),
        ]);
    }
}