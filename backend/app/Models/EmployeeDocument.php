<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EmployeeDocument extends Model
{
    use HasFactory;

    protected $fillable = [
        'employee_id',
        'document_type',
        'document_name',
        'file_path',
        'mime_type',
        'file_size',
        'expiry_date',
    ];

    protected $casts = [
        'file_size' => 'integer',
        'expiry_date' => 'date',
    ];

    public function employee()
    {
        return $this->belongsTo(
            Employee::class
        );
    }
}