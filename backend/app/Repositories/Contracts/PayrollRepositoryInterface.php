<?php

namespace App\Repositories\Contracts;

use App\Models\Payroll;
use Illuminate\Database\Eloquent\Collection;

interface PayrollRepositoryInterface
{
    public function all(): Collection;

    public function find(int $id): ?Payroll;

    public function findByEmployee(
        int $employeeId
    ): Collection;

    public function findByEmployeeAndPeriod(
        int $employeeId,
        int $month,
        int $year
    ): ?Payroll;

    public function create(array $data): Payroll;

    public function update(
        Payroll $payroll,
        array $data
    ): Payroll;

    public function delete(Payroll $payroll): bool;
}