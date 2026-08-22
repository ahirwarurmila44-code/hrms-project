<?php

namespace App\Repositories;

use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;

class UserRepository implements UserRepositoryInterface
{
    public function findByEmail(
        string $email
    ): ?User {

        return User::with([
            'role.permissions'
        ])
            ->where('email', $email)
            ->first();
    }

    public function findById(
        int $id
    ): ?User {

        return User::with([
            'role.permissions'
        ])->find($id);
    }

    public function create(
        array $data
    ): User {

        return User::create($data);
    }

    public function update(
        User $user,
        array $data
    ): User {

        $user->update($data);

        return $user->fresh([
            'role.permissions'
        ]);
    }
}