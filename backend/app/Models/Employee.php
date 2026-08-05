<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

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

        'password',

        'photo',

    ];

    /**
     * Employee belongs to a Department.
     */
    public function department()
    {
        return $this->belongsTo(Department::class);
    }

    /**
     * Employee belongs to a Designation.
     */
    public function designation()
    {
        return $this->belongsTo(Designation::class);
    }

    public function manager()
    {
        return $this->belongsTo(Employee::class,'manager_id');
    }

}