<?php

namespace App\Services;

use App\Models\Role;
use App\Models\User;
use App\Repositories\UserRepository;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class AuthService
{
    public function __construct(
        private UserRepository $userRepository
    ){}

    public function register(array $data): User
    {
        return DB::transaction(function () use ($data) {

            $employeeRole = Role::where('slug', 'employee')->firstOrFail();

            return $this->userRepository->create([

                'role_id' => $employeeRole->id,

                'name' => $data['name'],

                'email' => $data['email'],

                'phone' => $data['phone'] ?? null,

                'password' => Hash::make($data['password'])

            ]);
        });
    }

    public function login(array $data): User
    {
        if (! Auth::attempt([
            'email' => $data['email'],
            'password' => $data['password'],
        ])) {

            throw ValidationException::withMessages([
                'email' => ['Invalid credentials.'],
            ]);
        }

        /** @var User $user */
        $user = Auth::user();

        if ($user->status !== 'active') {

            Auth::logout();

            throw ValidationException::withMessages([
                'email' => ['Account is inactive.'],
            ]);
        }

        $user->update([
            'last_login_at' => now(),
        ]);

        return $user->load('role');
    }

    // public function login(array $data): User
    // {
    //     if (! Auth::attempt([
    //         'email' => $data['email'],
    //         'password' => $data['password'],
    //     ], $data['remember'] ?? false)) {

    //         throw ValidationException::withMessages([
    //             'email' => ['Invalid credentials.'],
    //         ]);
    //     }

    //     /** @var User $user */
    //     $user = Auth::user();

    //     if ($user->status !== 'active') {
    //         Auth::logout();

    //         throw ValidationException::withMessages([
    //             'email' => ['Account is inactive.'],
    //         ]);
    //     }

    //     $user->update([
    //         'last_login_at' => now(),
    //     ]);

    //     return $user->load('role');
    // }
    // protected UserRepository ($userRepository
    // ) {
    // }

    // public function login(string $email, string $password): array {
    //     $user = $this->userRepository
    //         ->findByEmail($email);

    //     if (!$user) {
    //         throw ValidationException::withMessages([
    //             'email' => [
    //                 'Invalid email or password.',
    //             ],
    //         ]);
    //     }

    //     if (!$user->is_active) {
    //         throw ValidationException::withMessages([
    //             'email' => [
    //                 'Your account is inactive.',
    //             ],
    //         ]);
    //     }

    //     if (!Hash::check($password, $user->password)) {
    //         throw ValidationException::withMessages([
    //             'email' => [
    //                 'Invalid email or password.',
    //             ],
    //         ]);
    //     }

    //     $user->tokens()->delete();

    //     $token = $user->createToken(
    //         'hrms-web'
    //     )->plainTextToken;

    //     return [
    //         'user' => $user->load(
    //             'role.permissions'
    //         ),
    //         'token' => $token,
    //     ];
    // }

    public function logout(User $user): void
    {
        $user->currentAccessToken()?->delete();
    }
}