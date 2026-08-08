<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Department extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name',
        'code',
        'description',
        'status',
    ];

    /**
     * Department employees.
     */
    public function employees(): HasMany
    {
        return $this->hasMany(
            Employee::class,
            'department_id'
        );
    }
}