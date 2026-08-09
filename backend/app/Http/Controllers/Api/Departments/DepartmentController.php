<?php

namespace App\Http\Controllers\Api\Departments;

use App\Http\Controllers\Controller;
use App\Http\Requests\Department\DepartmentListRequest;
use App\Http\Requests\Department\StoreDepartmentRequest;
use App\Http\Requests\Department\UpdateDepartmentRequest;
use App\Http\Resources\DepartmentResource;
use App\Services\DepartmentService;
use Illuminate\Http\JsonResponse;

class DepartmentController extends Controller
{
    protected DepartmentService $departmentService;

    public function __construct(
        DepartmentService $departmentService
    ) {
        $this->departmentService = $departmentService;
    }

    /**
     * Department listing.
     */
    public function index(
        DepartmentListRequest $request
    ): JsonResponse {

        $departments = $this->departmentService->getDepartments(
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Departments fetched successfully.',

            'data' => DepartmentResource::collection(
                $departments
            ),

            'meta' => [
                'current_page' => $departments->currentPage(),
                'last_page'    => $departments->lastPage(),
                'per_page'     => $departments->perPage(),
                'total'        => $departments->total(),
                'from'         => $departments->firstItem(),
                'to'           => $departments->lastItem(),
            ],
        ]);
    }

    /**
     * Store department.
     */
    public function store(
        StoreDepartmentRequest $request
    ): JsonResponse {

        $department = $this->departmentService->store(
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Department created successfully.',
            'data' => new DepartmentResource($department),
        ], 201);
    }

    /**
     * Show department.
     */
    public function show(int $id): JsonResponse
    {
        $department = $this->departmentService->getDepartment($id);

        return response()->json([
            'success' => true,
            'message' => 'Department fetched successfully.',
            'data' => new DepartmentResource($department),
        ]);
    }

    /**
     * Update department.
     */
    public function update(
        UpdateDepartmentRequest $request,
        int $id
    ): JsonResponse {

        $department = $this->departmentService->update(
            $id,
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Department updated successfully.',
            'data' => new DepartmentResource($department),
        ]);
    }

    /**
     * Toggle department status.
     */
  /**
 * Toggle department status.
 */
public function toggleStatus(int $id): JsonResponse
{
    $department =
        $this->departmentService->toggleStatus($id);

    return response()->json([
        'success' => true,

        'message' =>
            (int) $department->status === 1
                ? 'Department activated successfully.'
                : 'Department deactivated successfully.',

        'data' =>
            new DepartmentResource($department),
    ]);
}

    /**
     * Delete department.
     */
    public function destroy(int $id): JsonResponse
    {
        $this->departmentService->delete($id);

        return response()->json([
            'success' => true,
            'message' => 'Department deleted successfully.',
        ]);
    }
}