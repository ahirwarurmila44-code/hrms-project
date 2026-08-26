<?php

namespace App\Services;

use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;
use Illuminate\Support\Facades\Hash;

class UserService
{
    public function __construct(
        protected UserRepositoryInterface $userRepository
    ) {
    }

    public function getUsers()
    {
        return $this->userRepository->getAll();
    }

    public function getUser(int $id): User
    {
        return $this->userRepository->findById($id);
    }

    public function createUser(array $data): User
    {
        $data['password'] = Hash::make(
            $data['password']
        );

        return $this->userRepository->create($data);
    }

    public function updateUser(
        User $user,
        array $data
    ): User {

        if (!empty($data['password'])) {
            $data['password'] = Hash::make(
                $data['password']
            );
        } else {
            unset($data['password']);
        }

        return $this->userRepository->update(
            $user,
            $data
        );
    }

    public function deleteUser(User $user): bool
    {
        return $this->userRepository->delete($user);
    }
}