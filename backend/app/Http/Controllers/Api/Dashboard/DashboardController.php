<?php

namespace App\Http\Controllers\Api\Dashboard;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Http\Resources\UserResource;
use App\Traits\ApiResponse;

class DashboardController extends Controller
{
     use ApiResponse;
     public function index(Request $request)
    {
         return $this->successResponse(
            new UserResource($request->user()->load('role')),
            'User Dashboard fetched successfully.'
        );
    }   
}
