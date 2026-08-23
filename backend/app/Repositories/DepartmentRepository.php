<?php

namespace App\Repositories;

use App\Models\Department;
use App\Repositories\Contracts\DepartmentRepositoryInterface;

class DepartmentRepository implements DepartmentRepositoryInterface
{
    public function dropdown()
    {
        return Department::query()
            ->select('id', 'name')
            ->where('status', true)
            ->orderBy('name')
            ->get();
    }
}