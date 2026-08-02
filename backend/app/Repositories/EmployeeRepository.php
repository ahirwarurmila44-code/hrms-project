<?php

namespace App\Repositories;

use App\Models\Employee;
use App\Repositories\Contracts\EmployeeRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;

class EmployeeRepository implements EmployeeRepositoryInterface
{
    /**
     * Allowed sortable columns.
     */
    protected array $allowedSorts = [
        'employee_code',
        'first_name',
        'joining_date',
        'created_at',
    ];

    /**
     * Employee listing.
     */
    public function getEmployees(array $filters): LengthAwarePaginator
    {
        $query = Employee::query()
            ->with([
                'department:id,name',
                'designation:id,name',
                'manager:id,first_name,last_name'
            ]);

        $this->applySearch($query, $filters);

        $this->applyFilters($query, $filters);

        $this->applySorting($query, $filters);

        return $query->paginate(
            $filters['per_page']
        );
    }

    /**
     * Find employee.
     */
    public function findById(int $id)
    {
        return Employee::with([
            'department',
            'designation',
            'manager'
        ])->findOrFail($id);
    }

    /**
     * Apply search.
     */
    protected function applySearch(
        Builder $query,
        array $filters
    ): void {

        if (empty($filters['search'])) {
            return;
        }

        $keyword = trim($filters['search']);

        $query->where(function ($q) use ($keyword) {

            $q->where('employee_code', 'like', "%{$keyword}%")
                ->orWhere('first_name', 'like', "%{$keyword}%")
                ->orWhere('last_name', 'like', "%{$keyword}%")
                ->orWhere('email', 'like', "%{$keyword}%");

        });
    }

    /**
     * Apply filters.
     */
    protected function applyFilters(
        Builder $query,
        array $filters
    ): void {

        $query
            ->when(
                isset($filters['department']),
                fn($q) => $q->where(
                    'department_id',
                    $filters['department']
                )
            )
            ->when(
                isset($filters['designation']),
                fn($q) => $q->where(
                    'designation_id',
                    $filters['designation']
                )
            )
            ->when(
                isset($filters['status']),
                fn($q) => $q->where(
                    'status',
                    $filters['status']
                )
            );

    }

    /**
     * Apply sorting.
     */
    protected function applySorting(
        Builder $query,
        array $filters
    ): void {

        $sort = $filters['sort'];

        $direction = $filters['direction'];

        if (! in_array($sort, $this->allowedSorts)) {

            $sort = 'employee_code';

        }

        $query->orderBy($sort, $direction);
    }
}