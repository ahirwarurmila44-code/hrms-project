<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class LeaveType extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = ['name', 'code', 'days_per_year', 'description', 'days_allowed', 'status', 'is_paid', 'is_active',];
    protected $casts = ['days_per_year' => 'integer', 'days_allowed' => 'integer', 'is_paid' => 'boolean', 'is_active' => 'boolean',];

    public function leaveRequests()
    {
        return $this->hasMany(
            LeaveRequest::class,
            'leave_type'
        );
    }
}