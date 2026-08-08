<?php

namespace App\Repositories;

use App\Models\Department;
use App\Repositories\Contracts\DepartmentRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;

class DepartmentRepository
    implements DepartmentRepositoryInterface
{
    protected array $allowedSorts = [

        'name',
        'status',
        'created_at',

    ];


    /**
     * Get departments.
     */
    public function getDepartments(
        array $filters
    ): LengthAwarePaginator {

        $query =
            Department::query();


        $this->applySearch(
            $query,
            $filters
        );


        $this->applySorting(
            $query,
            $filters
        );


        return $query->paginate(
            $filters['per_page']
        );

    }


    /**
     * Find department.
     */
    public function findById(
        int $id
    ): Department {

        return Department::findOrFail(
            $id
        );

    }


    /**
     * Store.
     */
    public function store(
        array $data
    ): Department {

        return Department::create(
            $data
        );

    }


    /**
     * Update.
     */
    public function update(
        int $id,
        array $data
    ): Department {

        $department =
            $this->findById($id);

        $department->update(
            $data
        );

        return $department->fresh();

    }


    /**
     * Delete.
     */
    public function delete(
        int $id
    ): bool {

        $department =
            $this->findById($id);

        return $department->delete();

    }


    /**
     * Search.
     */
    protected function applySearch(
        Builder $query,
        array $filters
    ): void {

        if (
            empty($filters['search'])
        ) {

            return;

        }


        $keyword =
            trim(
                $filters['search']
            );


        $query->where(
            function ($q) use ($keyword) {

                $q->where(
                    'name',
                    'like',
                    "%{$keyword}%"
                )

                ->orWhere(
                    'description',
                    'like',
                    "%{$keyword}%"
                );

            }
        );

    }


    /**
     * Sorting.
     */
    protected function applySorting(
        Builder $query,
        array $filters
    ): void {

        $sort =
            $filters['sort'];

        $direction =
            $filters['direction'];


        if (
            !in_array(
                $sort,
                $this->allowedSorts,
                true
            )
        ) {

            $sort = 'name';

        }


        $query->orderBy(
            $sort,
            $direction
        );

    }
}