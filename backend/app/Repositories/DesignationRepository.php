<?php

namespace App\Repositories;

use App\Models\Designation;
use App\Repositories\Contracts\DesignationRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class DesignationRepository
    implements DesignationRepositoryInterface
{
    public function getDesignations(
        array $filters
    ): LengthAwarePaginator {

        $query = Designation::query()
            ->with('department');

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
                );

                $q->orWhere(
                    'name',
                    'like',
                    "%{$search}%"
                );
            });
        }

        /*
        |--------------------------------------------------------------------------
        | Department Filter
        |--------------------------------------------------------------------------
        */

        if (
            isset($filters['department_id']) &&
            $filters['department_id'] !== ''
        ) {

            $query->where(
                'department_id',
                $filters['department_id']
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Status Filter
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
            'department_id',
            'status',
            'created_at',
        ];

        if (!in_array(
            $sort,
            $allowedSorts
        )) {
            $sort = 'id';
        }

        if (!in_array(
            $direction,
            ['asc', 'desc']
        )) {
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

    public function findById(int $id)
    {
        return Designation::with(
            'department'
        )->findOrFail($id);
    }

    public function store(array $data)
    {
        $designation =
            Designation::create($data);

        return $designation->load(
            'department'
        );
    }

    public function update(
        int $id,
        array $data
    ) {

        $designation =
            Designation::findOrFail($id);

        $designation->update($data);

        return $designation
            ->fresh()
            ->load('department');
    }

    public function toggleStatus(int $id)
    {
        $designation =
            Designation::findOrFail($id);

        $designation->status =
            !$designation->status;

        $designation->save();

        return $designation
            ->fresh()
            ->load('department');
    }

    public function delete(int $id)
    {
        $designation =
            Designation::findOrFail($id);

        return $designation->delete();
    }
}