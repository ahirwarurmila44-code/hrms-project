<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Designation extends Model
{
    protected $fillable = [
        'department_id',
        'code',
        'name',
        'description',
        'status',
    ];

    protected $casts = [
        'status' => 'boolean',
    ];

    /**
     * Designation belongs to Department.
     */
    public function department(): BelongsTo
    {
        return $this->belongsTo(
            Department::class
        );
    }
}