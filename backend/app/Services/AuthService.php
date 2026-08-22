<?php

namespace App\Services;

use App\Models\Role;
use App\Models\User;
use App\Repositories\UserRepository;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthService
{
    public function __construct(
        protected UserRepository $userRepository
    ) {
    }

    /**
     * Login User
     */
    public function login(
        string $email,
        string $password
    ): array {
        $user = $this->userRepository->findByEmail($email);

        if (!$user) {
            throw ValidationException::withMessages([
                'email' => [
                    'Invalid email or password.',
                ],
            ]);
        }

        if (!$user->is_active) {
            throw ValidationException::withMessages([
                'email' => [
                    'Your account is inactive.',
                ],
            ]);
        }

        if (!Hash::check($password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => [
                    'Invalid email or password.',
                ],
            ]);
        }

        $user->tokens()->delete();

        $token = $user
            ->createToken('hrms-web')
            ->plainTextToken;

        $user->load([
            'role.permissions',
        ]);

        return [
            'user' => $user,
            'token' => $token,
        ];
    }

    /**
     * Logout User
     */
    public function logout(User $user): void
    {
        $user->currentAccessToken()?->delete();
    }

    /**
     * Register User
     */
    public function register(array $data): User
    {
        return DB::transaction(function () use ($data) {

            $employeeRole = Role::where(
                'slug',
                'employee'
            )->first();

            if (!$employeeRole) {
                throw ValidationException::withMessages([
                    'role' => [
                        'Default employee role does not exist.',
                    ],
                ]);
            }

            return $this->userRepository->create([
                'role_id' => $employeeRole->id,
                'name' => $data['name'],
                'email' => $data['email'],
                'phone' => $data['phone'] ?? null,
                'password' => Hash::make($data['password']),
                'is_active' => true,
            ]);
        });
    }
}