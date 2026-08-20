<?php

namespace App\Http\Controllers\Api\Profile;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Traits\ApiResponse;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    use ApiResponse;

    public function profile(Request $request)
    {
        return $this->successResponse(
            new UserResource(
                $request->user()->load('role')
            ),
            'Profile fetched successfully.'
        );
    }
}