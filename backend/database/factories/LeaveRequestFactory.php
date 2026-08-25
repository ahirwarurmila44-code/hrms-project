<?php

namespace Database\Factories;

use App\Models\Employee;
use App\Models\LeaveRequest;
use App\Models\LeaveType;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class LeaveRequestFactory extends Factory
{
    protected $model = LeaveRequest::class;

    public function definition(): array
    {
        $startDate = fake()->dateTimeBetween(
            'now',
            '+3 months'
        );

        $endDate = fake()->dateTimeBetween(
            $startDate,
            '+3 months'
        );

        $totalDays = max(
            1,
            $startDate->diff($endDate)->days + 1
        );

        return [
            'employee_id' => Employee::factory(),

            'leave_type_id' => LeaveType::factory(),

            'start_date' => $startDate->format('Y-m-d'),

            'end_date' => $endDate->format('Y-m-d'),

            'total_days' => $totalDays,

            'reason' => fake()->sentence(),

            'status' => 'pending',

            'approved_by' => null,

            'approved_at' => null,

            'rejection_reason' => null,
        ];
    }

    public function approved(): static
    {
        return $this->state(fn() => [
            'status' => 'approved',

            'approved_by' => User::factory(),

            'approved_at' => now(),

            'rejection_reason' => null,
        ]);
    }

    public function rejected(): static
    {
        return $this->state(fn() => [
            'status' => 'rejected',

            'approved_by' => User::factory(),

            'approved_at' => now(),

            'rejection_reason' => fake()->sentence(),
        ]);
    }
}