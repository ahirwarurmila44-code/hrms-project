<?php

namespace App\Repositories;

use App\Models\Payroll;
use App\Repositories\Contracts\PayrollRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

class PayrollRepository implements PayrollRepositoryInterface
{
    public function all(): Collection
    {
        return Payroll::with('employee')
            ->latest('year')
            ->latest('month')
            ->get();
    }

    public function find(int $id): ?Payroll
    {
        return Payroll::with('employee')
            ->find($id);
    }

    public function findByEmployee(
        int $employeeId
    ): Collection {
        return Payroll::with('employee')
            ->where('employee_id', $employeeId)
            ->latest('year')
            ->latest('month')
            ->get();
    }

    public function findByEmployeeAndPeriod(
        int $employeeId,
        int $month,
        int $year
    ): ?Payroll {
        return Payroll::with('employee')
            ->where('employee_id', $employeeId)
            ->where('month', $month)
            ->where('year', $year)
            ->first();
    }

    public function create(array $data): Payroll
    {
        return Payroll::create($data);
    }

    public function update(
        Payroll $payroll,
        array $data
    ): Payroll {
        $payroll->update($data);

        return $payroll->fresh([
            'employee',
        ]);
    }

    public function delete(Payroll $payroll): bool
    {
        return $payroll->delete();
    }
}