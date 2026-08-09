<?php

namespace App\Repositories;

use App\Models\Department;
use App\Repositories\Contracts\DepartmentRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class DepartmentRepository implements DepartmentRepositoryInterface
{
    /**
     * Get departments
     */
    public function getDepartments(
        array $filters
    ): LengthAwarePaginator {

        $query = Department::query();

        /*
        |--------------------------------------------------------------------------
        | Search
        |--------------------------------------------------------------------------
        */

        if (!empty($filters['search'])) {

            $search = $filters['search'];

            $query->where(function ($q) use ($search) {

                $q->where(
                    'code',
                    'like',
                    "%{$search}%"
                )
                ->orWhere(
                    'name',
                    'like',
                    "%{$search}%"
                );

            });
        }

        /*
        |--------------------------------------------------------------------------
        | Status
        |--------------------------------------------------------------------------
        */

        if (
            isset($filters['status']) &&
            $filters['status'] !== ''
        ) {

            $query->where(
                'status',
                $filters['status']
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Sorting
        |--------------------------------------------------------------------------
        */

        $sort = $filters['sort'] ?? 'id';

        $direction =
            $filters['direction'] ?? 'desc';

        $allowedSorts = [
            'id',
            'code',
            'name',
            'status',
            'created_at',
        ];

        if (!in_array($sort, $allowedSorts)) {
            $sort = 'id';
        }

        if (
            !in_array(
                $direction,
                ['asc', 'desc']
            )
        ) {
            $direction = 'desc';
        }

        $query->orderBy(
            $sort,
            $direction
        );

        /*
        |--------------------------------------------------------------------------
        | Pagination
        |--------------------------------------------------------------------------
        */

        $perPage =
            $filters['per_page'] ?? 10;

        return $query->paginate(
            $perPage
        );
    }

    /**
     * Find department
     */
    public function findById(int $id)
    {
        return Department::findOrFail($id);
    }

    /**
     * Store department
     */
    public function store(array $data)
    {
        return Department::create($data);
    }

    /**
     * Update department
     */
    public function update(
        int $id,
        array $data
    ) {

        $department =
            Department::findOrFail($id);

        $department->update($data);

        return $department->fresh();
    }

    /**
     * Toggle department status
     */
    // public function toggleStatus(int $id)
    // {
    //     $department =
    //         Department::findOrFail($id);

    //     $department->status =
    //         $department->status === '1'
    //             ? '0'
    //             : '1';

    //     $department->save();

    //     return $department->fresh();
    // }

/**
 * Toggle department status
 */
public function toggleStatus(int $id): Department
{
    $department = Department::findOrFail($id);

    $department->status =
        $department->status === 1
            ? 0
            : 1;

    $department->save();

    return $department->fresh();
}
    /**
     * Delete department
     */
    public function delete(int $id)
    {
        $department =
            Department::findOrFail($id);

        return $department->delete();
    }
}