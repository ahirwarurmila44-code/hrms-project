<?php

namespace App\Services;

use App\Repositories\Contracts\DepartmentRepositoryInterface;

class DepartmentService
{
    protected DepartmentRepositoryInterface
        $departmentRepository;


    public function __construct(
        DepartmentRepositoryInterface
            $departmentRepository
    ) {

        $this->departmentRepository =
            $departmentRepository;

    }


    /**
     * Listing.
     */
    public function getDepartments(
        array $filters
    ) {

        return $this->departmentRepository
            ->getDepartments(
                $filters
            );

    }


    /**
     * Get department.
     */
    public function getDepartment(
        int $id
    ) {

        return $this->departmentRepository
            ->findById(
                $id
            );

    }


    /**
     * Store.
     */
    public function store(
        array $data
    ) {

        return $this->departmentRepository
            ->store(
                $data
            );

    }


    /**
     * Update.
     */
    public function update(
        int $id,
        array $data
    ) {

        return $this->departmentRepository
            ->update(
                $id,
                $data
            );

    }


    /**
     * Delete.
     */
    public function delete(
        int $id
    ) {

        return $this->departmentRepository
            ->delete(
                $id
            );

    }
}