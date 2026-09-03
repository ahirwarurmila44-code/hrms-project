<?php

namespace App\Repositories;

use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;

class UserRepository implements UserRepositoryInterface
{
    public function getAll()
    {
        return User::with([
            'role',
        ])
            ->latest()
            ->paginate(10);
    }

    public function findById(int $id): User
    {
        return User::with([
            'role.permissions',
        ])->findOrFail($id);
    }

    public function findByEmail(string $email): ?User
    {
        return User::with([
            'role.permissions',
        ])->where('email', $email)->first();
    }

    public function create(array $data): User
    {
        $user = User::create($data);

        return $user->fresh([
            'role.permissions',
        ]);
    }

    public function update(User $user, array $data): User
    {
        $user->update($data);

        return $user->fresh([
            'role.permissions',
        ]);
    }

    public function delete(User $user): bool
    {
        return $user->delete();
    }
}