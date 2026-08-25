<?php

namespace Database\Seeders;

use App\Models\Attendance;
use App\Models\Employee;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class AttendanceSeeder extends Seeder
{
    public function run(): void
    {
        $employeeIds = Employee::pluck('id');

        if ($employeeIds->isEmpty()) {
            $this->command->warn(
                'No employees found. Attendance seeding skipped.'
            );

            return;
        }

        $records = [];

        while (count($records) < 50) {

            $employeeId = $employeeIds->random();

            $date = Carbon::today()->subDays(
                fake()->numberBetween(0, 29)
            );

            $key = $employeeId . '-' . $date->format('Y-m-d');

            if (isset($records[$key])) {
                continue;
            }

            $status = fake()->randomElement([
                'present',
                'present',
                'present',
                'late',
                'half_day',
                'absent',
                'leave',
            ]);

            $checkIn = null;
            $checkOut = null;

            if (
                in_array($status, [
                    'present',
                    'late',
                    'half_day',
                ])
            ) {
                $checkIn = fake()->dateTimeBetween(
                    '08:30',
                    '10:00'
                );

                $checkOut = fake()->dateTimeBetween(
                    '17:00',
                    '19:00'
                );
            }

            $records[$key] = [
                'employee_id' => $employeeId,
                'attendance_date' => $date->format('Y-m-d'),
                'check_in' => $checkIn?->format('H:i:s'),
                'check_out' => $checkOut?->format('H:i:s'),
                'status' => $status,
                'remarks' => fake()->optional()->sentence(),
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }

        Attendance::insert(array_values($records));

        $this->command->info(
            count($records) . ' attendance records created.'
        );
    }
}