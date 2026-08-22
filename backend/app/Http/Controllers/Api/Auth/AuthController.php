<?php

namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Services\Auth\AuthService;
use App\Traits\ApiResponse;
use Illuminate\Http\Request;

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

    public function logout(
        Request $request
    ) {

        $this->authService->logout(
            $request->user()
        );

        return $this->success(
            null,
            'Logout successful'
        );
    }
}