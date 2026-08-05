<?php

namespace App\Services;

use App\Repositories\EmployeeRepository;

class EmployeeService
{
    protected EmployeeRepository $employeeRepository;

    public function __construct(EmployeeRepository $employeeRepository)
    {
        $this->employeeRepository = $employeeRepository;
    }

    /**
     * Employee Listing
     */
    public function getEmployees(array $filters)
    {
        return $this->employeeRepository->getEmployees($filters);
    }

    /**
     * Employee Details
     */
    public function getEmployee(int $id)
    {
        return $this->employeeRepository->findById($id);
    }

    /**
     * Store Employee
     */
    public function store(array $data)
    {
        return $this->employeeRepository->store($data);
    }

    /**
     * Update Employee
     */
    public function update(int $id, array $data)
    {
        return $this->employeeRepository->update($id, $data);
    }

    /**
     * Delete Employee
     */
    public function delete(int $id)
    {
        return $this->employeeRepository->delete($id);
    }
}

