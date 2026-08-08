<?php

namespace App\Repositories;

use App\Models\Employee;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

class EmployeeRepository
{
    /**
     * Get employees
     */
    public function getEmployees(array $filters)
    {
        $query = Employee::query()
            ->with([
                'department',
                'designation',
                'manager',
            ]);

        /*
        |--------------------------------------------------------------------------
        | Search
        |--------------------------------------------------------------------------
        */

        if (!empty($filters['search'])) {

            $search = $filters['search'];

            $query->where(function ($q) use ($search) {

                $q->where('employee_code', 'like', "%{$search}%")
                    ->orWhere('first_name', 'like', "%{$search}%")
                    ->orWhere('last_name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%");

            });
        }

        /*
        |--------------------------------------------------------------------------
        | Department
        |--------------------------------------------------------------------------
        */

        if (!empty($filters['department'])) {

            $query->where(
                'department_id',
                $filters['department']
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Status
        |--------------------------------------------------------------------------
        */

        if (!empty($filters['status'])) {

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

        $direction = $filters['direction'] ?? 'desc';

        $allowedSorts = [
            'id',
            'employee_code',
            'first_name',
            'last_name',
            'email',
            'joining_date',
            'status',
            'created_at',
        ];

        if (!in_array($sort, $allowedSorts)) {
            $sort = 'id';
        }

        if (!in_array($direction, ['asc', 'desc'])) {
            $direction = 'desc';
        }

        $query->orderBy($sort, $direction);

        /*
        |--------------------------------------------------------------------------
        | Pagination
        |--------------------------------------------------------------------------
        */

        $perPage = $filters['per_page'] ?? 10;

        return $query->paginate($perPage);
    }

    /**
     * Find employee by ID
     */
    public function findById(int $id): Employee
    {
        return Employee::with([
            'department',
            'designation',
            'manager',
        ])->findOrFail($id);
    }

    /**
     * Store employee
     */
    public function store(array $data): Employee
    {
        return DB::transaction(function () use ($data) {

            /*
            |--------------------------------------------------------------------------
            | Password
            |--------------------------------------------------------------------------
            */

            if (!empty($data['password'])) {

                $data['password'] = Hash::make(
                    $data['password']
                );

            }

            /*
            |--------------------------------------------------------------------------
            | Remove confirmation field
            |--------------------------------------------------------------------------
            */

            unset($data['password_confirmation']);

            /*
            |--------------------------------------------------------------------------
            | Photo
            |--------------------------------------------------------------------------
            */

            if (
                isset($data['photo']) &&
                $data['photo'] instanceof UploadedFile
            ) {

                $data['photo'] = $data['photo']->store(
                    'employees',
                    'public'
                );

            }

            /*
            |--------------------------------------------------------------------------
            | Create employee
            |--------------------------------------------------------------------------
            */

            $employee = Employee::create($data);

            /*
            |--------------------------------------------------------------------------
            | Return relationships
            |--------------------------------------------------------------------------
            */

            return $employee->load([
                'department',
                'designation',
                'manager',
            ]);
        });
    }

    /**
     * Update employee
     */
    public function update(int $id, array $data): Employee
    {
        return DB::transaction(function () use ($id, $data) {

            /*
            |--------------------------------------------------------------------------
            | Find employee
            |--------------------------------------------------------------------------
            */

            $employee = Employee::findOrFail($id);

            /*
            |--------------------------------------------------------------------------
            | Handle password
            |--------------------------------------------------------------------------
            */

            if (
                isset($data['password']) &&
                !empty($data['password'])
            ) {

                $data['password'] = Hash::make(
                    $data['password']
                );

            } else {

                /*
                Do NOT overwrite existing password
                with empty string.
                */

                unset($data['password']);

            }

            /*
            |--------------------------------------------------------------------------
            | Remove confirmation
            |--------------------------------------------------------------------------
            */

            unset($data['password_confirmation']);

            /*
            |--------------------------------------------------------------------------
            | Handle photo
            |--------------------------------------------------------------------------
            */

            if (
                isset($data['photo']) &&
                $data['photo'] instanceof UploadedFile
            ) {

                /*
                Delete old photo
                */

                if ($employee->photo) {

                    Storage::disk('public')->delete(
                        $employee->photo
                    );
                }

                /*
                Store new photo
                */

                $data['photo'] = $data['photo']->store(
                    'employees',
                    'public'
                );

            } else {

                /*
                No new photo uploaded.
                Keep existing photo.
                */

                unset($data['photo']);
            }

            /*
            |--------------------------------------------------------------------------
            | Remove method spoofing field
            |--------------------------------------------------------------------------
            */

            unset($data['_method']);

            /*
            |--------------------------------------------------------------------------
            | Update
            |--------------------------------------------------------------------------
            */

            $employee->update($data);

            /*
            |--------------------------------------------------------------------------
            | Refresh model
            |--------------------------------------------------------------------------
            */

            return $employee->fresh([
                'department',
                'designation',
                'manager',
            ]);
        });
    }

    /**
     * Delete employee
     */

    /**
 * Toggle employee status
 */
    public function toggleStatus(int $id): Employee
    {
        $employee = Employee::findOrFail($id);

        $employee->status =
            $employee->status === 'active'
                ? 'inactive'
                : 'active';

        $employee->save();

        return $employee->fresh([
            'department',
            'designation',
            'manager',
        ]);
    }
    public function delete(int $id): bool
    {
        $employee = Employee::findOrFail($id);

        /*
        |--------------------------------------------------------------------------
        | Delete photo
        |--------------------------------------------------------------------------
        */

        if ($employee->photo) {

            Storage::disk('public')->delete(
                $employee->photo
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Soft delete
        |--------------------------------------------------------------------------
        */

        return $employee->delete();
    }
}