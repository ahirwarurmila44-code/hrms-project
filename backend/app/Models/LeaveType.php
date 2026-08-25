<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class LeaveType extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'name',
        'code',
        'description',
        'days_allowed',
        'is_paid',
        'status',
    ];

    protected $casts = [
        'days_allowed' => 'integer',
        'is_paid' => 'boolean',
        'status' => 'boolean',
    ];

    public function leaveRequests()
    {
        return $this->hasMany(
            LeaveRequest::class
        );
    }
}