<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EmployeeController extends Controller
{
    public function index(
        Request $request
    ): JsonResponse {
        $this->authorize(
            'viewAny',
            Employee::class
        );

        $employees = Employee::query()
            ->latest()
            ->paginate(15);

        return response()->json([
            'success' => true,
            'data' => $employees,
        ]);
    }

    public function show(
        Employee $employee
    ): JsonResponse {
        $this->authorize(
            'view',
            $employee
        );

        return response()->json([
            'success' => true,
            'data' => $employee,
        ]);
    }

    public function store(
        Request $request
    ): JsonResponse {
        $this->authorize(
            'create',
            Employee::class
        );

        // Your existing Service goes here.

        return response()->json([
            'success' => true,
            'message' => 'Employee created.',
        ], 201);
    }

    public function update(
        Request $request,
        Employee $employee
    ): JsonResponse {
        $this->authorize(
            'update',
            $employee
        );

        // Your existing Service goes here.

        return response()->json([
            'success' => true,
            'message' => 'Employee updated.',
        ]);
    }

    public function destroy(
        Employee $employee
    ): JsonResponse {
        $this->authorize(
            'delete',
            $employee
        );

        $employee->delete();

        return response()->json([
            'success' => true,
            'message' => 'Employee deleted.',
        ]);
    }
}