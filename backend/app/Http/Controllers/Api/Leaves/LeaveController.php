<?php

namespace App\Http\Controllers\Api\Leaves;

use App\Http\Controllers\Controller;
use App\Http\Requests\Leave\StoreLeaveRequest;
use App\Http\Requests\Leave\UpdateLeaveRequest;
use App\Http\Resources\LeaveResource;
use App\Models\Leave;
use App\Models\LeaveType;
use App\Traits\ApiResponse;
use Illuminate\Http\Request;

class LeaveController extends Controller
{
    use ApiResponse;

    /**
     * Display user's leave records.
     */
    public function index(Request $request)
    {
        $employee = $request->user()->employee;

        if (!$employee) {
            return $this->error(
                'Employee profile not found.',
                404
            );
        }

        // Get employee's leave requests
        $leaves = Leave::with([
            'employee',
            'employee.department',
            'employee.designation',
            'leaveType',
        ])
            ->where('employee_id', $employee->id)
            ->latest()
            ->get();

        // Get active leave types only
        $leaveTypes = LeaveType::query()
            ->where('is_active', true)
            ->where('status', 1)
            ->orderBy('name')
            ->get();

        // Calculate leave balance
        $balance = $leaveTypes->map(function ($leaveType) use ($employee) {

            $used = Leave::where('employee_id', $employee->id)
                ->where('leave_type', $leaveType->id)
                ->whereIn('status', [
                    'pending',
                    'approved',
                ])
                ->get()
                ->sum(function ($leave) {

                    if (!$leave->start_date || !$leave->end_date) {
                        return 0;
                    }

                    return $leave->start_date->diffInDays(
                        $leave->end_date
                    ) + 1;
                });

            return [
                'leave_type_id' => $leaveType->id,
                'name' => $leaveType->name,
                'code' => $leaveType->code,
                'days_allowed' => $leaveType->days_allowed,
                'used' => $used,
                'remaining' => max(
                    0,
                    $leaveType->days_allowed - $used
                ),
                'is_paid' => $leaveType->is_paid,
            ];
        });

        return $this->success([
            'leave_types' => $leaveTypes,
            'requests' => LeaveResource::collection($leaves),
            'balance' => $balance,
        ]);
    }

    public function types()
    {
        $leaveTypes = LeaveType::query()
            ->where('is_active', true)
            ->where('status', 1)
            ->orderBy('name')
            ->get();

        return $this->success([
            'leave_types' => $leaveTypes,
        ]);
    }

    /**
     * Display a single leave application.
     */
    public function show(Request $request, Leave $leave)
    {
        $employee = $request->user()->employee;

        if (!$employee) {
            return $this->error(
                'Employee profile not found.',
                404
            );
        }

        if ($leave->employee_id !== $employee->id) {
            return $this->error(
                'Unauthorized access.',
                403
            );
        }

        $leave->load([
            'employee',
            'employee.department',
            'employee.designation',
            'leaveType',
        ]);

        return $this->success(
            new LeaveResource($leave)
        );
    }
    /**
     * Store a new leave application.
     */

    public function store(StoreLeaveRequest $request)
    {
        $user = $request->user();

        $employee = $user->employee;

        if (!$employee) {
            return $this->error(
                'Employee profile not found.',
                404
            );
        }

        $leave = Leave::create([
            'employee_id' => $employee->id,

            // React: leave_type_id
            // DB: leave_type
            'leave_type' => $request->leave_type_id,

            // React: from_date
            // DB: start_date
            'start_date' => $request->from_date,

            // React: to_date
            // DB: end_date
            'end_date' => $request->to_date,

            'reason' => $request->reason,

            'status' => 'pending',
        ]);

        $leave->load([
            'employee',
            'employee.department',
            'employee.designation',
        ]);

        return $this->success(
            new LeaveResource($leave),
            'Leave application submitted successfully.',
            201
        );
    }
    /**
     * Display a leave.
     */
    // public function show(Request $request, Leave $leave)
    // {
    //     $employee = $request->user()->employee;

    //     if (!$employee) {
    //         return $this->error(
    //             'Employee profile not found.',
    //             404
    //         );
    //     }

    //     if ($leave->employee_id !== $employee->id) {
    //         return $this->error(
    //             'Unauthorized access.',
    //             403
    //         );
    //     }

    //     $leave->load([
    //         'employee',
    //         'employee.department',
    //         'employee.designation',
    //     ]);

    //     return $this->success(
    //         new LeaveResource($leave)
    //     );
    // }

    /**
     * Update pending leave.
     */
    public function update(UpdateLeaveRequest $request, Leave $leave)
    {
        $employee = $request->user()->employee;

        if (!$employee) {
            return $this->error(
                'Employee profile not found.',
                404
            );
        }

        if ($leave->employee_id !== $employee->id) {
            return $this->error(
                'Unauthorized access.',
                403
            );
        }

        if ($leave->status !== 'pending') {
            return $this->error(
                'Only pending leave applications can be updated.',
                422
            );
        }

        $leave->update(
            $request->validated()
        );

        $leave->load([
            'employee',
            'employee.department',
            'employee.designation',
        ]);

        return $this->success(
            new LeaveResource($leave),
            'Leave application updated successfully.'
        );
    }


    public function updateStatus(Request $request, Leave $leave)
    {
        $request->validate([
            'status' => [
                'required',
                'string',
                'in:approved,rejected',
            ],
        ]);

        if ($leave->status !== 'pending') {
            return $this->error(
                'Only pending leave applications can have their status changed.',
                422
            );
        }

        $leave->update([
            'status' => $request->status,
        ]);

        $leave->load([
            'employee',
            'employee.department',
            'employee.designation',
            'leaveType',
        ]);

        return $this->success(
            new LeaveResource($leave),
            'Leave status updated successfully.'
        );
    }
    /**
     * Cancel a pending leave.
     */
    public function destroy(Request $request, Leave $leave)
    {
        $employee = $request->user()->employee;

        if (!$employee) {
            return $this->error(
                'Employee profile not found.',
                404
            );
        }

        if ($leave->employee_id !== $employee->id) {
            return $this->error(
                'Unauthorized access.',
                403
            );
        }

        if ($leave->status !== 'pending') {
            return $this->error(
                'Only pending leave applications can be cancelled.',
                422
            );
        }

        $leave->update([
            'status' => 'cancelled',
        ]);

        return $this->success(
            null,
            'Leave application cancelled successfully.'
        );
    }
}