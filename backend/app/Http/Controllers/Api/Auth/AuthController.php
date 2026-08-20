<?php

namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\ForgotPasswordRequest;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\ResetPasswordRequest;
use App\Http\Resources\UserResource;
use App\Services\AuthService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use App\Http\Requests\Auth\RegisterRequest;
use App\Traits\ApiResponse;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
     use ApiResponse;

    public function __construct( private AuthService $authService) {}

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
    
    public function login( LoginRequest $request): JsonResponse {
        $result = $this->authService->login(
            $request->email,
            $request->password
        );

        return response()->json([
            'success' => true,

            'message' => 'Login successful.',

            'token' => $result['token'],

            'user' => new UserResource(
                $result['user']
            ),
        ]);

        //  $user = $this->authService->login(
        //     $request->validated()
        // );

        // $request->session()->regenerate();

        // return $this->successResponse(
        //     new UserResource($user),
        //     'Login successful.'
        // );

    }

    public function me( Request $request): JsonResponse {
        $user = $request->user()
            ->load('role.permissions');

        return response()->json([
            'success' => true,

            'user' => new UserResource($user),
        ]);
    }

    public function logout( Request $request): JsonResponse {
        $this->authService->logout(
            $request->user()
        );

        return response()->json([
            'success' => true,

            'message' => 'Logged out successfully.',
        ]);

        // Auth::logout();

        // $request->session()->invalidate();

        // $request->session()->regenerateToken();

        // return $this->successResponse(
        //     null,
        //     'Logged out successfully.'
        // );
    }

    public function forgotPassword( ForgotPasswordRequest $request): JsonResponse {
        $status = Password::sendResetLink(
            $request->only('email')
        );

        if ($status !== Password::RESET_LINK_SENT) {
            return response()->json([
                'success' => false,
                'message' => __($status),
            ], 422);
        }

        return response()->json([
            'success' => true,
            'message' => 'Password reset link sent.',
        ]);
    }

    public function resetPassword(ResetPasswordRequest $request): JsonResponse {
        $status = Password::reset(
            $request->only(
                'email',
                'password',
                'password_confirmation',
                'token'
            ),
            function ($user, $password) {
                $user->forceFill([
                    'password' => Hash::make($password),

                    'remember_token' => Str::random(60),
                ])->save();

                $user->tokens()->delete();
            }
        );

        if ($status !== Password::PASSWORD_RESET) {
            return response()->json([
                'success' => false,
                'message' => __($status),
            ], 422);
        }

        return response()->json([
            'success' => true,
            'message' => 'Password reset successfully.',
        ]);
    }

    /**
     * Login
     */
    // public function login(LoginRequest $request)
    // {
       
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
    // }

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
   
}