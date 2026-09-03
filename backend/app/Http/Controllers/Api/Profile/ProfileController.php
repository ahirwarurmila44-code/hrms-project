<?php

namespace App\Http\Controllers\Api\Profile;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Traits\ApiResponse;
use Illuminate\Http\Request;
use App\Models\LoginActivity;

class ProfileController extends Controller
{
    use ApiResponse;

    public function profile(Request $request)
    {
        return $this->successResponse(
            new UserResource(
                $request->user()->load('role')
            ),
            'Profile fetched successfully.'
        );
    }

    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:20'],
            'gender' => ['nullable', 'in:male,female,other'],
            'dob' => ['nullable', 'date'],
            'address' => ['nullable', 'string', 'max:1000'],
        ]);

        /*
        |--------------------------------------------------------------------------
        | Update User
        |--------------------------------------------------------------------------
        */

        $user->update([
            'name' => $validated['name'],
            'phone' => $validated['phone'] ?? null,
        ]);

        /*
        |--------------------------------------------------------------------------
        | Update Employee
        |--------------------------------------------------------------------------
        */

        $employee = $user->employee;

        if ($employee) {

            /*
            | Keep employee phone synchronized with user phone.
            */

            $employee->update([
                'phone' => $validated['phone'] ?? null,
                'gender' => $validated['gender'] ?? null,
                'dob' => $validated['dob'] ?? null,
                'address' => $validated['address'] ?? null,
            ]);
        }

        /*
        |--------------------------------------------------------------------------
        | Reload Relationships
        |--------------------------------------------------------------------------
        */

        $user->load([
            'role.permissions',
            'employee.department',
            'employee.designation',
            'employee.manager',
        ]);

        return response()->json([
            'message' => 'Profile updated successfully.',
            'user' => $user,
        ]);
    }

    public function changePassword(Request $request)
    {
        $request->validate([
            'current_password' => ['required', 'string'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $user = $request->user();

        if (
            !Hash::check(
                $request->current_password,
                $user->password
            )
        ) {
            return response()->json([
                'message' => 'Current password is incorrect.',
            ], 422);
        }

        $user->update([
            'password' => $request->password,
        ]);

        /*
        |--------------------------------------------------------------------------
        | Revoke existing Sanctum tokens
        |--------------------------------------------------------------------------
        */

        $user->tokens()->delete();

        /*
        |--------------------------------------------------------------------------
        | Create new token
        |--------------------------------------------------------------------------
        */

        $token = $user->createToken('hrms-web')->plainTextToken;

        return response()->json([
            'message' => 'Password changed successfully.',
            'token' => $token,
        ]);
    }

    // public function activity(Request $request)
    // {
    //     $activities = LoginActivity::where(
    //         'user_id',
    //         $request->user()->id
    //     )
    //         ->latest('created_at')
    //         ->limit(20)
    //         ->get();

    //     return response()->json([
    //         'activities' => $activities,
    //     ]);
    // }
}