<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Traits\ApiResponse;

class EmployeeController extends Controller
{
     use ApiResponse;
    public function __construct(
        protected EmployeeService $employeeService
    ){}

    // public function index(Request $request)
    // {
    //     return EmployeeResource::collection(
    //         $this->employeeService->getEmployees(
    //             $request->all()
    //         )
    //     );

    //     //  return $this->successResponse(
    //     //     $employees,
    //     //     'Employees fetched successfully'
    //     // );
    // }

   
   public function index(EmployeeListRequest $request)
    {
        $employees = $this->employeeService
            ->getEmployees($request->validated());

        return EmployeeResource::collection($employees);
    }
    public function store(StoreEmployeeRequest $request)
    {
        // $employee = $this->employeeService
        //     ->create($request->validated());

        // return new EmployeeResource($employee);

         $employee = $this->employeeService->store($request->validated());

        return $this->successResponse(
            $employee,
            'Employee created successfully',
            201
        );
    }

    public function show(Employee $employee)
    {
        return new EmployeeResource($employee);
    }

    public function update(
        UpdateEmployeeRequest $request,
        Employee $employee
    ) {

        $employee = $this->employeeService
            ->update($employee,$request->validated());

        return new EmployeeResource($employee);
    }

    public function destroy(Employee $employee)
    {
        $this->employeeService->delete($employee);

        return response()->json([
            'message'=>'Employee deleted successfully.'
        ]);
    }
}