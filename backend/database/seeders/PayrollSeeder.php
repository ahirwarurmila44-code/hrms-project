<?php

namespace Database\Seeders;

use App\Models\Employee;
use App\Models\Payroll;
use Illuminate\Database\Seeder;

class PayrollSeeder extends Seeder
{
    public function run(): void
    {
        $employees = Employee::pluck('id');

        if ($employees->isEmpty()) {
            $this->command->warn(
                'No employees found. Payroll seeding skipped.'
            );

            return;
        }

        $records = [];

        /*
        |--------------------------------------------------------------------------
        | Create payroll records
        |--------------------------------------------------------------------------
        |
        | 20 employees × 1 payroll record for the current month.
        |
        */

        foreach ($employees as $employeeId) {

            $basicSalary = fake()->randomFloat(
                2,
                25000,
                150000
            );

            $allowances = fake()->randomFloat(
                2,
                1000,
                20000
            );

            $deductions = fake()->randomFloat(
                2,
                500,
                10000
            );

            $grossSalary = $basicSalary + $allowances;

            $netSalary = $grossSalary - $deductions;

            $status = fake()->randomElement([
                'pending',
                'processed',
                'paid',
            ]);

            $paymentDate = null;

            if ($status === 'paid') {
                $paymentDate = now()->subDays(
                    fake()->numberBetween(1, 15)
                )->format('Y-m-d');
            }

            $records[] = [
                'employee_id' => $employeeId,

                'month' => now()->month,

                'year' => now()->year,

                'basic_salary' => $basicSalary,

                'allowances' => $allowances,

                'deductions' => $deductions,

                'gross_salary' => $grossSalary,

                'net_salary' => $netSalary,

                'payment_date' => $paymentDate,

                'status' => $status,

                'created_at' => now(),

                'updated_at' => now(),
            ];
        }

        Payroll::insert($records);

        $this->command->info(
            count($records)
            . ' payroll records created.'
        );
    }
}