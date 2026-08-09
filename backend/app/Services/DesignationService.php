<?php

namespace App\Services;

use App\Repositories\Contracts\DesignationRepositoryInterface;

class DesignationService
{
    protected DesignationRepositoryInterface
        $designationRepository;

    public function __construct(
        DesignationRepositoryInterface
        $designationRepository
    ) {
        $this->designationRepository =
            $designationRepository;
    }

    public function getDesignations(
        array $filters
    ) {
        return $this->designationRepository
            ->getDesignations($filters);
    }

    public function getDesignation(int $id)
    {
        return $this->designationRepository
            ->findById($id);
    }

    public function store(array $data)
    {
        return $this->designationRepository
            ->store($data);
    }

    public function update(
        int $id,
        array $data
    ) {
        return $this->designationRepository
            ->update($id, $data);
    }

    public function toggleStatus(int $id)
    {
        return $this->designationRepository
            ->toggleStatus($id);
    }

    public function delete(int $id)
    {
        return $this->designationRepository
            ->delete($id);
    }
}