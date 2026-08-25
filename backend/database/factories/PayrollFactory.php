<?php

namespace Database\Factories;

use App\Models\Employee;
use App\Models\Payroll;
use Illuminate\Database\Eloquent\Factories\Factory;

class PayrollFactory extends Factory
{
    protected $model = Payroll::class;

    public function definition(): array
    {
        $employeeId = Employee::query()
            ->inRandomOrder()
            ->value('id');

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

        return [
            'employee_id' => $employeeId,

            'month' => now()->month,

            'year' => now()->year,

            'basic_salary' => $basicSalary,

            'allowances' => $allowances,

            'deductions' => $deductions,

            'gross_salary' => $grossSalary,

            'net_salary' => $netSalary,

            'payment_date' => fake()->optional()->date(),

            'status' => fake()->randomElement([
                'pending',
                'processed',
                'paid',
            ]),
        ];
    }

    public function paid(): static
    {
        return $this->state(fn() => [
            'status' => 'paid',
            'payment_date' => fake()->date(),
        ]);
    }

    public function pending(): static
    {
        return $this->state(fn() => [
            'status' => 'pending',
            'payment_date' => null,
        ]);
    }
}