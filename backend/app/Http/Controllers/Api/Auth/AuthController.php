<?php

namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Services\Auth\AuthService;
use App\Traits\ApiResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Http\Requests\Auth\ForgotPasswordRequest;
use App\Http\Requests\Auth\ResetPasswordRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    use ApiResponse;

    public function __construct(
        protected AuthService $authService
    ) {
    }

    public function login(
        LoginRequest $request
    ) {

        $result =
            $this->authService->login(
                $request->email,
                $request->password
            );

        return $this->success([
            'token' => $result['token'],

            'user' =>
                new UserResource(
                    $result['user']
                ),
        ], 'Login successful');
    }

    public function register(
        RegisterRequest $request
    ) {

        $user =
            $this->authService->register(
                $request->validated()
            );

        return $this->success(
            new UserResource($user),
            'Registration successful',
            201
        );
    }

    public function me(
        Request $request
    ) {

        $user = $request
            ->user()
            ->load([
                'role.permissions'
            ]);

        return $this->success([
            'user' =>
                new UserResource($user)
        ]);
    }

    public function logout(Request $request) {

        $this->authService->logout(
            $request->user()
        );

        return $this->success(
            null,
            'Logout successful'
        );
    }
}

// public function forgotPassword(ForgotPasswordRequest $request): JsonResponse {
    //     $status = Password::sendResetLink(
    //         $request->only('email')
    //     );

    //     if ($status !== Password::RESET_LINK_SENT) {
    //         return response()->json([
    //             'success' => false,
    //             'message' => __($status),
    //         ], 422);
    //     }

    //     return response()->json([
    //         'success' => true,
    //         'message' => 'Password reset link sent.',
    //     ]);
    // }

    // public function resetPassword(ResetPasswordRequest $request): JsonResponse {
    //     $status = Password::reset(
    //         $request->only(
    //             'email',
    //             'password',
    //             'password_confirmation',
    //             'token'
    //         ),
    //         function ($user, $password) {
    //             $user->forceFill([
    //                 'password' => Hash::make($password),

    //                 'remember_token' => Str::random(60),
    //             ])->save();

    //             $user->tokens()->delete();
    //         }
    //     );

    //     if ($status !== Password::PASSWORD_RESET) {
    //         return response()->json([
    //             'success' => false,
    //             'message' => __($status),
    //         ], 422);
    //     }

    //     return response()->json([
    //         'success' => true,
    //         'message' => 'Password reset successfully.',
    //     ]);
    // }