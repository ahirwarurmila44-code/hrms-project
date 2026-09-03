<?php

namespace App\Services;

use App\Models\Role;
use App\Models\User;
use App\Models\LoginActivity;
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

    public function login(
        string $email,
        string $password
    ) {
        if (! Auth::attempt([
            'email' => $email,
            'password' => $password,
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

        /*
        |--------------------------------------------------------------------------
        | Record Login Activity
        |--------------------------------------------------------------------------
        */

        $userAgent = request()->userAgent();

        LoginActivity::create([
            'user_id' => $user->id,
            'action' => 'login',
            'ip_address' => request()->ip(),
            'user_agent' => $userAgent,
            'device' => $this->getDevice($userAgent),
            'browser' => $this->getBrowser($userAgent),
            'platform' => $this->getPlatform($userAgent),
            'created_at' => now(),
        ]);

        /*
        |--------------------------------------------------------------------------
        | Create Sanctum Token
        |--------------------------------------------------------------------------
        */

        $token = $user
            ->createToken('hrms-web')
            ->plainTextToken;

        return [
            'token' => $token,
            'user' => $user->load('role'),
        ];
    }

    public function updateProfile(
        User $user,
        array $data
    ): User {
        $user->update([
            'name' => $data['name'],
            'email' => $data['email'],
            'phone' => $data['phone'] ?? null,
        ]);

        return $user->fresh()->load(
            'role.permissions'
        );
    }
    public function changePassword(
        User $user,
        string $password
    ): void {
        $user->update([
            'password' => Hash::make($password),
        ]);

        $user->tokens()->delete();
    }
    private function getDevice(?string $userAgent): string
    {
        if (!$userAgent) {
            return 'Unknown';
        }

        if (preg_match(
            '/mobile|android|iphone|ipad/i',
            $userAgent
        )) {
            return 'Mobile';
        }

        return 'Desktop';
    }

    /*
    |--------------------------------------------------------------------------
    | Detect Browser
    |--------------------------------------------------------------------------
    */

    private function getBrowser(?string $userAgent): string
    {
        if (!$userAgent) {
            return 'Unknown';
        }

        if (preg_match('/edg/i', $userAgent)) {
            return 'Edge';
        }

        if (preg_match('/chrome/i', $userAgent)) {
            return 'Chrome';
        }

        if (preg_match('/firefox/i', $userAgent)) {
            return 'Firefox';
        }

        if (preg_match('/safari/i', $userAgent)) {
            return 'Safari';
        }

        return 'Unknown';
    }

    /*
    |--------------------------------------------------------------------------
    | Detect Platform
    |--------------------------------------------------------------------------
    */

    private function getPlatform(?string $userAgent): string
    {
        if (!$userAgent) {
            return 'Unknown';
        }

        if (preg_match('/windows/i', $userAgent)) {
            return 'Windows';
        }

        if (preg_match('/macintosh|mac os/i', $userAgent)) {
            return 'macOS';
        }

        if (preg_match('/android/i', $userAgent)) {
            return 'Android';
        }

        if (preg_match('/iphone|ipad/i', $userAgent)) {
            return 'iOS';
        }

        if (preg_match('/linux/i', $userAgent)) {
            return 'Linux';
        }

        return 'Unknown';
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