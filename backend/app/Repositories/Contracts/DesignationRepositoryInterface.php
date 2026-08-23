<?php

namespace App\Repositories\Contracts;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface DesignationRepositoryInterface
{
    public function getDesignations(
        array $filters
    ): LengthAwarePaginator;

    public function findById(
        int $id
    );

    public function store(
        array $data
    );

    public function update(
        int $id,
        array $data
    );

    public function toggleStatus(
        int $id
    );

    public function delete(
        int $id
    );
}