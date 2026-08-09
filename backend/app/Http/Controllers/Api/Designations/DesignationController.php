<?php

namespace App\Http\Controllers\Api\Designations;

use App\Http\Controllers\Controller;
use App\Http\Requests\Designation\DesignationListRequest;
use App\Http\Requests\Designation\StoreDesignationRequest;
use App\Http\Requests\Designation\UpdateDesignationRequest;
use App\Http\Resources\DesignationResource;
use App\Services\DesignationService;
use Illuminate\Http\JsonResponse;

class DesignationController extends Controller
{
    protected DesignationService $designationService;

    public function __construct(
        DesignationService $designationService
    ) {
        $this->designationService =
            $designationService;
    }

    /*
    |--------------------------------------------------------------------------
    | Index
    |--------------------------------------------------------------------------
    */

    public function index(
        DesignationListRequest $request
    ): JsonResponse {

        $designations =
            $this->designationService
                ->getDesignations(
                    $request->validated()
                );

        return response()->json([

            'success' => true,

            'message' =>
                'Designations fetched successfully.',

            'data' =>
                DesignationResource::collection(
                    $designations
                ),

            'meta' => [

                'current_page' =>
                    $designations->currentPage(),

                'last_page' =>
                    $designations->lastPage(),

                'per_page' =>
                    $designations->perPage(),

                'total' =>
                    $designations->total(),

                'from' =>
                    $designations->firstItem(),

                'to' =>
                    $designations->lastItem(),
            ],
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | Store
    |--------------------------------------------------------------------------
    */

    public function store(
        StoreDesignationRequest $request
    ): JsonResponse {

        $designation =
            $this->designationService
                ->store(
                    $request->validated()
                );

        return response()->json([

            'success' => true,

            'message' =>
                'Designation created successfully.',

            'data' =>
                new DesignationResource(
                    $designation
                ),

        ], 201);
    }

    /*
    |--------------------------------------------------------------------------
    | Show
    |--------------------------------------------------------------------------
    */

    public function show(
        int $id
    ): JsonResponse {

        $designation =
            $this->designationService
                ->getDesignation($id);

        return response()->json([

            'success' => true,

            'message' =>
                'Designation fetched successfully.',

            'data' =>
                new DesignationResource(
                    $designation
                ),

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | Update
    |--------------------------------------------------------------------------
    */

    public function update(
        UpdateDesignationRequest $request,
        int $id
    ): JsonResponse {

        $designation =
            $this->designationService
                ->update(
                    $id,
                    $request->validated()
                );

        return response()->json([

            'success' => true,

            'message' =>
                'Designation updated successfully.',

            'data' =>
                new DesignationResource(
                    $designation
                ),

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | Toggle Status
    |--------------------------------------------------------------------------
    */

    public function toggleStatus(
        int $id
    ): JsonResponse {

        $designation =
            $this->designationService
                ->toggleStatus($id);

        return response()->json([

            'success' => true,

            'message' =>
                $designation->status
                    ? 'Designation activated successfully.'
                    : 'Designation deactivated successfully.',

            'data' =>
                new DesignationResource(
                    $designation
                ),

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    public function destroy(
        int $id
    ): JsonResponse {

        $this->designationService
            ->delete($id);

        return response()->json([

            'success' => true,

            'message' =>
                'Designation deleted successfully.',

        ]);
    }
}