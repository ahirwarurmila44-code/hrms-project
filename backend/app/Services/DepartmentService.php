<?php

namespace App\Services;

use App\Repositories\Contracts\DepartmentRepositoryInterface;

class DepartmentService
{
    protected DepartmentRepositoryInterface $departmentRepository;

    public function __construct(
        DepartmentRepositoryInterface $departmentRepository
    ) {
        $this->departmentRepository =
            $departmentRepository;
    }

    public function getDepartments(
        array $filters
    ) {
        return $this->departmentRepository
            ->getDepartments($filters);
    }

    public function getDepartment(int $id)
    {
        return $this->departmentRepository
            ->findById($id);
    }

    public function store(array $data)
    {
        return $this->departmentRepository
            ->store($data);
    }

    public function update(
        int $id,
        array $data
    ) {
        return $this->departmentRepository
            ->update($id, $data);
    }

    /**
     * Toggle department status
     */
    public function toggleStatus(int $id)
    {
        return $this->departmentRepository
            ->toggleStatus($id);
    }

    public function delete(int $id)
    {
        return $this->departmentRepository
            ->delete($id);
    }
}