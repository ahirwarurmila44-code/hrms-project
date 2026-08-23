<?php

namespace App\Services\Auth;

use App\Models\Role;
use App\Repositories\Contracts\UserRepositoryInterface;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthService
{
    public function __construct(
        protected UserRepositoryInterface $users
    ) {
    }

    public function login(
        string $email,
        string $password
    ): array {

        $user = $this->users->findByEmail($email);

        if (!$user) {
            throw ValidationException::withMessages([
                'email' => [
                    'Invalid credentials.'
                ],
            ]);
        }

        if (!$user->is_active) {
            throw ValidationException::withMessages([
                'email' => [
                    'Your account is inactive.'
                ],
            ]);
        }

        if (
            !Hash::check(
                $password,
                $user->password
            )
        ) {

            throw ValidationException::withMessages([
                'email' => [
                    'Invalid credentials.'
                ],
            ]);
        }

        $user->update([
            'last_login_at' => now(),
        ]);

        $user->tokens()->delete();

        $token = $user
            ->createToken('hrms-web')
            ->plainTextToken;

        $user->load([
            'role.permissions'
        ]);

        return [
            'token' => $token,
            'user' => $user,
        ];
    }

    public function logout(
        $user
    ): void {

        $user
            ->currentAccessToken()
                ?->delete();
    }

    public function register(
        array $data
    ) {

        $employeeRole = Role::where(
            'slug',
            'employee'
        )->firstOrFail();

        $data['role_id'] =
            $employeeRole->id;

        $user = $this->users->create(
            $data
        );

        return $user->load([
            'role.permissions'
        ]);
    }
}