<?php

namespace App\Repositories\Contracts;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface EmployeeRepositoryInterface
{
    /**
     * Get employee listing.
     */
    public function getEmployees(array $filters): LengthAwarePaginator;

    /**
     * Find employee by ID.
     */
    public function findById(int $id);
}