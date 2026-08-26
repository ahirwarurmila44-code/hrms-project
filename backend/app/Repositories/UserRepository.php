<?php

namespace App\Repositories;

use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;

class UserRepository implements UserRepositoryInterface
{
    /**
     * Get paginated users.
     */
    public function getAll()
    {
        return User::with([
            'role',
        ])
            ->latest()
            ->paginate(10);
    }

    /**
     * Find user by email.
     */
    public function findByEmail(string $email): ?User
    {
        return User::with([
            'role.permissions',
        ])
            ->where('email', $email)
            ->first();
    }

    /**
     * Find user by ID.
     */
    public function findById(int $id): User
    {
        return User::with([
            'role.permissions',
        ])->findOrFail($id);
    }

    /**
     * Create user.
     */
    public function create(array $data): User
    {
        return User::create($data);
    }

    /**
     * Update user.
     */
    public function update(User $user, array $data): User
    {
        $user->update($data);

        return $user->fresh([
            'role.permissions',
        ]);
    }

    /**
     * Delete user.
     */
    public function delete(User $user): bool
    {
        return $user->delete();
    }
}