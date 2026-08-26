<?php

namespace App\Http\Controllers\Api\Users;

use App\Http\Controllers\Controller;
use App\Http\Requests\Users\StoreUserRequest;
use App\Http\Requests\Users\UpdateUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Services\UserService;
use Illuminate\Http\JsonResponse;

class UserController extends Controller
{
    public function __construct(
        protected UserService $userService
    ) {
    }

    /**
     * Display users.
     */
    public function index()
    {
        $users = $this->userService->getUsers();

        return UserResource::collection($users);
    }

    /**
     * Store user.
     */
    public function store(
        StoreUserRequest $request
    ): JsonResponse {

        $user = $this->userService->createUser(
            $request->validated()
        );

        return response()->json([
            'message' => 'User created successfully.',

            'data' => new UserResource(
                $user->load('role.permissions')
            ),
        ], 201);
    }

    /**
     * Display user.
     */
    public function show(int $id): UserResource
    {
        $user = $this->userService->getUser($id);

        return new UserResource($user);
    }

    /**
     * Update user.
     */
    public function update(
        UpdateUserRequest $request,
        int $id
    ): JsonResponse {

        $user = $this->userService->getUser($id);

        $user = $this->userService->updateUser(
            $user,
            $request->validated()
        );

        return response()->json([
            'message' => 'User updated successfully.',

            'data' => new UserResource($user),
        ]);
    }

    /**
     * Delete user.
     */
    public function destroy(int $id): JsonResponse
    {
        $user = $this->userService->getUser($id);

        $this->userService->deleteUser($user);

        return response()->json([
            'message' => 'User deleted successfully.',
        ]);
    }
}