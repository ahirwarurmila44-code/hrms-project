<?php

namespace App\Http\Controllers\Api\Employees;

use App\Http\Controllers\Controller;
use App\Http\Requests\Employee\EmployeeListRequest;
use App\Http\Requests\Employee\StoreEmployeeRequest;
use App\Http\Requests\Employee\UpdateEmployeeRequest;
use App\Http\Resources\EmployeeResource;
use App\Services\EmployeeService;
use Illuminate\Http\JsonResponse;

class EmployeeController extends Controller
{
    /**
     * Employee Service
     */
    protected EmployeeService $employeeService;


    /**
     * Constructor
     */
    public function __construct(
        EmployeeService $employeeService
    ) {
        $this->employeeService = $employeeService;
    }


    /**
     * Employee Listing
     */
    public function index(
        EmployeeListRequest $request
    ): JsonResponse {

        $employees = $this->employeeService->getEmployees(
            $request->validated()
        );


        /*
        |--------------------------------------------------------------------------
        | No Employees Found
        |--------------------------------------------------------------------------
        */

        if ($employees->total() === 0) {

            return response()->json([

                'success' => true,

                'message' => 'No employees found.',

                'data' => [],

                'meta' => [

                    'current_page' =>
                        $employees->currentPage(),

                    'last_page' =>
                        $employees->lastPage(),

                    'per_page' =>
                        $employees->perPage(),

                    'total' =>
                        $employees->total(),

                    'from' =>
                        $employees->firstItem(),

                    'to' =>
                        $employees->lastItem(),

                ],

            ]);
        }


        /*
        |--------------------------------------------------------------------------
        | Employees Found
        |--------------------------------------------------------------------------
        */

        return response()->json([

            'success' => true,

            'message' => 'Employees fetched successfully.',

            'data' => EmployeeResource::collection(
                $employees->items()
            ),

            'meta' => [

                'current_page' =>
                    $employees->currentPage(),

                'last_page' =>
                    $employees->lastPage(),

                'per_page' =>
                    $employees->perPage(),

                'total' =>
                    $employees->total(),

                'from' =>
                    $employees->firstItem(),

                'to' =>
                    $employees->lastItem(),

            ],

        ]);
    }


    /**
     * Store Employee
     */
    public function store(
        StoreEmployeeRequest $request
    ): JsonResponse {

        $employee = $this->employeeService->store(
            $request->validated()
        );


        return response()->json([

            'success' => true,

            'message' =>
                'Employee created successfully.',

            'data' =>
                new EmployeeResource($employee),

        ], 201);
    }


    /**
     * Employee Details
     */
    public function show(int $id): JsonResponse
    {
        $employee =
            $this->employeeService->getEmployee($id);


        return response()->json([

            'success' => true,

            'message' =>
                'Employee fetched successfully.',

            'data' =>
                new EmployeeResource($employee),

        ]);
    }


    /**
     * Update Employee
     */
    public function update(
        UpdateEmployeeRequest $request,
        int $id
    ): JsonResponse {

        $employee =
            $this->employeeService->update(
                $id,
                $request->validated()
            );


        return response()->json([

            'success' => true,

            'message' =>
                'Employee updated successfully.',

            'data' =>
                new EmployeeResource($employee),

        ]);
    }


    /**
     * Toggle Employee Status
     */
    public function toggleStatus(
        int $id
    ): JsonResponse {

        $employee =
            $this->employeeService->toggleStatus($id);


        return response()->json([

            'success' => true,

            'message' =>
                'Employee status updated successfully.',

            'data' =>
                new EmployeeResource($employee),

        ]);
    }


    /**
     * Delete Employee
     */
    public function destroy(
        int $id
    ): JsonResponse {

        $this->employeeService->delete($id);


        return response()->json([

            'success' => true,

            'message' =>
                'Employee deleted successfully.',

        ]);
    }
}