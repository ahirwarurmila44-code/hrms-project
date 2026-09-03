<?php

namespace App\Http\Controllers\Api\Payroll;

use App\Http\Controllers\Controller;
use App\Http\Requests\Payroll\StorePayrollRequest;
use App\Http\Requests\Payroll\UpdatePayrollRequest;
use App\Http\Resources\PayrollResource;
use App\Models\Payroll;
use App\Repositories\Contracts\PayrollRepositoryInterface;
use Illuminate\Http\Request;
class PayrollController extends Controller
{
    public function __construct(
        protected PayrollRepositoryInterface $payrollRepository
    ) {
    }

    /**
     * Employee payroll history.
     */
    public function index(Request $request)
    {
        $employee = $request->user()->employee;

        if (!$employee) {
            return response()->json([
                'success' => false,
                'message' => 'Employee profile not found.',
            ], 404);
        }

        $payrolls = $this->payrollRepository
            ->findByEmployee($employee->id);

        return response()->json([
            'success' => true,
            'message' => 'Payroll fetched successfully.',
            'data' => PayrollResource::collection($payrolls),
        ]);
    }

    /**
     * Employee payroll detail.
     */
    public function show(
        Request $request,
        Payroll $payroll
    ) {
        $employee = $request->user()->employee;

        if (!$employee) {
            return response()->json([
                'success' => false,
                'message' => 'Employee profile not found.',
            ], 404);
        }

        if ($payroll->employee_id !== $employee->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized access.',
            ], 403);
        }

        $payroll = $this->payrollRepository
            ->find($payroll->id);

        return response()->json([
            'success' => true,
            'message' => 'Payroll fetched successfully.',
            'data' => new PayrollResource($payroll),
        ]);
    }
}