<?php

namespace App\Http\Controllers\Api\Departments;

use App\Http\Controllers\Controller;
use App\Http\Resources\DropdownResource;
use App\Services\DepartmentService;

class DepartmentController extends Controller
{
    public function __construct(
        protected DepartmentService $departmentService
    ) {}

    public function dropdown()
    {
        $departments = $this->departmentService->dropdown();

        return $this->successResponse(
            DropdownResource::collection($departments),
            'Departments fetched successfully.'
        );
    }
}