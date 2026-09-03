<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Employee extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'employee_code',
        'first_name',
        'last_name',
        'email',
        'phone',
        'gender',
        'dob',
        'address',
        'department_id',
        'designation_id',
        'manager_id',
        'joining_date',
        'status',
        'photo',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'dob' => 'date',
        'joining_date' => 'date',
    ];

    /*
    |--------------------------------------------------------------------------
    | Department
    |--------------------------------------------------------------------------
    */

    public function department(): BelongsTo
    {
        return $this->belongsTo(
            Department::class,
            'department_id'
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Designation
    |--------------------------------------------------------------------------
    */

    public function designation(): BelongsTo
    {
        return $this->belongsTo(
            Designation::class,
            'designation_id'
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Manager
    |--------------------------------------------------------------------------
    */

    public function manager(): BelongsTo
    {
        return $this->belongsTo(
            Employee::class,
            'manager_id'
        );
    }

    /*
    |--------------------------------------------------------------------------
    | User
    |--------------------------------------------------------------------------
    |
    | users.employee_id -> employees.id
    |
    */

    public function user(): HasOne
    {
        return $this->hasOne(
            User::class,
            'employee_id',
            'id'
        );
    }

    public function leaveRequests()
    {
        return $this->hasMany(
            LeaveRequest::class,
            'employee_id'
        );
    }

    public function leaves()
    {
        return $this->hasMany(
            Leave::class,
            'employee_id'
        );
    }
}