<?php

namespace App\Http\Controllers\Api\Attendance;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use Illuminate\Http\Request;

class AttendanceController extends Controller
{
    /**
     * Display current user's attendance.
     */
    public function index(Request $request)
    {
        $user = $request->user();

        $employee = $user->employee;

        if (!$employee) {
            return response()->json([
                'message' => 'Employee profile not found.'
            ], 404);
        }

        $today = Attendance::where('employee_id', $employee->id)
            ->whereDate('attendance_date', today())
            ->first();

        $attendances = Attendance::where('employee_id', $employee->id)
            ->latest('attendance_date')
            ->limit(30)
            ->get();

        return response()->json([
            'today' => $today,
            'attendances' => $attendances,
        ]);
    }

    /**
     * Check in.
     */
    public function checkIn(Request $request)
    {
        $user = $request->user();

        $employee = $user->employee;

        if (!$employee) {
            return response()->json([
                'message' => 'Employee profile not found.'
            ], 404);
        }

        $existing = Attendance::where('employee_id', $employee->id)
            ->whereDate('attendance_date', today())
            ->first();

        if ($existing) {
            return response()->json([
                'message' => 'Attendance already marked for today.',
                'attendance' => $existing,
            ], 422);
        }

        $attendance = Attendance::create([
            'employee_id' => $employee->id,
            'attendance_date' => today(),
            'check_in' => now()->format('H:i:s'),
            'status' => 'present',
        ]);

        return response()->json([
            'message' => 'Check in successful.',
            'attendance' => $attendance,
        ], 201);
    }

    /**
     * Check out.
     */
    public function checkOut(Request $request)
    {
        $user = $request->user();

        $employee = $user->employee;

        if (!$employee) {
            return response()->json([
                'message' => 'Employee profile not found.'
            ], 404);
        }

        $attendance = Attendance::where('employee_id', $employee->id)
            ->whereDate('attendance_date', today())
            ->first();

        if (!$attendance) {
            return response()->json([
                'message' => 'Please check in first.'
            ], 422);
        }

        if ($attendance->check_out) {
            return response()->json([
                'message' => 'You have already checked out.',
                'attendance' => $attendance,
            ], 422);
        }

        $attendance->update([
            'check_out' => now()->format('H:i:s'),
        ]);

        return response()->json([
            'message' => 'Check out successful.',
            'attendance' => $attendance,
        ]);
    }
}