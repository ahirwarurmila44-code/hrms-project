<?php

namespace Database\Factories;

use App\Models\Attendance;
use App\Models\Employee;
use Illuminate\Database\Eloquent\Factories\Factory;

class AttendanceFactory extends Factory
{
    protected $model = Attendance::class;

    public function definition(): array
    {
        $status = fake()->randomElement([
            'present',
            'absent',
            'late',
            'half_day',
            'leave',
        ]);

        return [
            'employee_id' => Employee::query()
                ->inRandomOrder()
                ->value('id'),

            'attendance_date' => fake()
                ->dateTimeBetween('-30 days', 'now')
                ->format('Y-m-d'),

            'check_in' => in_array($status, ['absent', 'leave'])
                ? null
                : fake()->time('H:i:s'),

            'check_out' => in_array($status, ['absent', 'leave'])
                ? null
                : fake()->time('H:i:s'),

            'status' => $status,

            'remarks' => fake()->optional()->sentence(),
        ];
    }
}