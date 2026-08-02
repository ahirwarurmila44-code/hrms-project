<?php

namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Services\AuthService;
use App\Traits\ApiResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    use ApiResponse;

    public function __construct(
        private AuthService $authService
    ) {}

    /**
     * Register
     */
    public function register(RegisterRequest $request)
    {
        //  dd('Register Controller Hit');
        $user = $this->authService->register(
            $request->validated()
        );

        $user->load('role');

        return $this->successResponse(
            new UserResource($user),
            'Registration successful.',
            201
        );
    }

    /**
     * Login
     */
    public function login(LoginRequest $request)
    {
    //      dd(
    //     $request->hasSession(),
    //     $request->route()->gatherMiddleware()
    // );
        $user = $this->authService->login(
            $request->validated()
        );

        $request->session()->regenerate();

        return $this->successResponse(
            new UserResource($user),
            'Login successful.'
        );

        // =================================

        // if (!Auth::attempt($credentials)) {
        //     return response()->json([
        //         'message' => 'Invalid credentials'
        //     ], 401);
        // }

        // $request->session()->regenerate();

        // return response()->json([
        //     'message' => 'Login successful',
        //     'user' => Auth::user(),
        // ]);
    }

     /**
     * Profile
     */
    // public function profile(Request $request)
    // {
    //     return $this->successResponse(
    //         new UserResource($request->user()->load('role')),
    //         'User profile fetched successfully.'
    //     );
    // }

    /**
     * Logout
     */
    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return $this->successResponse(
            null,
            'Logged out successfully.'
        );
    }
}