<?php

namespace App\Repositories;

use App\Models\Employee;
use App\Repositories\Contracts\EmployeeRepositoryInterface;

class EmployeeRepository implements EmployeeRepositoryInterface
{
    public function all(array $filters = [])
    {
        return Employee::query()
            ->with(['department', 'designation', 'manager'])

            ->when($filters['search'] ?? null, function ($q, $search) {

                $q->where(function ($query) use ($search) {

                    $query->where('employee_code', 'like', "%{$search}%")
                        ->orWhere('first_name', 'like', "%{$search}%")
                        ->orWhere('last_name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('phone', 'like', "%{$search}%");
                });

            })

            ->when($filters['department'] ?? null, function ($q, $department) {

                $q->where('department_id', $department);

            })

            ->when($filters['designation'] ?? null, function ($q, $designation) {

                $q->where('designation_id', $designation);

            })

            ->when(isset($filters['status']), function ($q) use ($filters) {

                $q->where('status', $filters['status']);

            })

            ->when($filters['gender'] ?? null, function ($q, $gender) {

                $q->where('gender', $gender);

            })

            ->orderBy(
                $filters['sort'] ?? 'created_at',
                'desc'
            )

            ->paginate(10);
    }
}