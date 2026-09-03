<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\Auth\AuthController;
// use App\Http\Controllers\Api\Dashboard\DashboardController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Api\Departments\DepartmentController;
use App\Http\Controllers\Api\Designations\DesignationController;
use App\Http\Controllers\Api\Employees\EmployeeController;
use App\Http\Controllers\Api\Permissions\PermissionController;
use App\Http\Controllers\Api\Profile\ProfileController;
use App\Http\Controllers\Api\Roles\RoleController;
use App\Http\Controllers\Api\Users\UserController;
use App\Http\Controllers\Api\Attendance\AttendanceController;
use App\Http\Controllers\Api\Leaves\LeaveController;
use App\Http\Controllers\Api\Payroll\PayrollController;

/*
|--------------------------------------------------------------------------
| Public Authentication
|--------------------------------------------------------------------------
*/

Route::prefix('auth')->group(function () {

    Route::post('/login', [AuthController::class, 'login']);

    Route::post('/register', [AuthController::class, 'register']);

});


/*
|--------------------------------------------------------------------------
| Authenticated Routes
|--------------------------------------------------------------------------
*/

Route::middleware([
    'auth:sanctum',
    'active',
])->group(function () {

    /*
    |--------------------------------------------------------------------------
    | Authentication
    |--------------------------------------------------------------------------
    */

    Route::prefix('auth')->group(function () {

        Route::get('/me', [AuthController::class, 'me']);

        Route::post('/logout', [AuthController::class, 'logout']);

    });


    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    Route::get(
        '/dashboard/super-admin',
        [DashboardController::class, 'superAdmin']
    );

    Route::get('/dashboard', [
        DashboardController::class,
        'dashboard',
    ]);


    /*
    |--------------------------------------------------------------------------
    | Profile
    |--------------------------------------------------------------------------
    */

    Route::get('/profile', [
        ProfileController::class,
        'show',
    ]);

    Route::put('/auth/profile', [ProfileController::class, 'updateProfile']);
    Route::put(
        '/auth/change-password',
        [ProfileController::class, 'changePassword']
    );

    Route::get(
        '/auth/activity',
        [AuthController::class, 'activity']
    );

    // leaves
    Route::get('/leaves/types', [
        LeaveController::class,
        'types'
    ]);

    Route::get('/leaves', [
        LeaveController::class,
        'index'
    ]);

    Route::post('/leaves', [
        LeaveController::class,
        'store'
    ]);

    Route::get('/leaves/{leave}', [
        LeaveController::class,
        'show'
    ]);

    Route::put('/leaves/{leave}', [
        LeaveController::class,
        'update'
    ]);

    Route::patch(
        '/leaves/{leave}/status',
        [LeaveController::class, 'updateStatus']
    )->middleware('permission:leave.approve');
    
    Route::delete('/leaves/{leave}', [
        LeaveController::class,
        'destroy'
    ]);
    /*
    |--------------------------------------------------------------------------
    | Users
    |--------------------------------------------------------------------------
    */

    Route::prefix('users')->group(function () {

        Route::get('/', [
            UserController::class,
            'index',
        ])->middleware('permission:users.view');


        Route::post('/', [
            UserController::class,
            'store',
        ])->middleware('permission:users.create');


        Route::get('/{id}', [
            UserController::class,
            'show',
        ])->middleware('permission:users.view');


        Route::put('/{id}', [
            UserController::class,
            'update',
        ])->middleware('permission:users.update');


        Route::delete('/{id}', [
            UserController::class,
            'destroy',
        ])->middleware('permission:users.delete');

    });


    /*
    |--------------------------------------------------------------------------
    | Roles
    |--------------------------------------------------------------------------
    */

    Route::prefix('roles')->group(function () {

        Route::get('/', [
            RoleController::class,
            'index',
        ])->middleware('permission:roles.view');


        Route::post('/', [
            RoleController::class,
            'store',
        ])->middleware('permission:roles.create');


        Route::get('/{id}', [
            RoleController::class,
            'show',
        ])->middleware('permission:roles.view');


        Route::put('/{id}', [
            RoleController::class,
            'update',
        ])->middleware('permission:roles.update');


        Route::delete('/{id}', [
            RoleController::class,
            'destroy',
        ])->middleware('permission:roles.delete');

    });

    // Attendance 

    Route::get('/attendance', [ AttendanceController::class, 'index' ]); 
    Route::post('/attendance/check-in', [ AttendanceController::class, 'checkIn' ]); 
    Route::post('/attendance/check-out', [ AttendanceController::class, 'checkOut' ]);

    /*
    |--------------------------------------------------------------------------
    | Permissions
    |--------------------------------------------------------------------------
    */

    Route::prefix('permissions')->group(function () {

        Route::get('/', [
            PermissionController::class,
            'index',
        ])->middleware('permission:permissions.view');


        Route::post('/', [
            PermissionController::class,
            'store',
        ])->middleware('permission:permissions.create');


        Route::get('/{id}', [
            PermissionController::class,
            'show',
        ])->middleware('permission:permissions.view');


        Route::put('/{id}', [
            PermissionController::class,
            'update',
        ])->middleware('permission:permissions.update');


        Route::delete('/{id}', [
            PermissionController::class,
            'destroy',
        ])->middleware('permission:permissions.delete');

    });


    /*
    |--------------------------------------------------------------------------
    | Employee Dropdowns
    |--------------------------------------------------------------------------
    |
    | These routes must appear before /{employee}.
    |
    */

    Route::get('/departments/dropdown', [
        DepartmentController::class,
        'dropdown',
    ]);

    Route::get('/designations/dropdown', [
        DesignationController::class,
        'dropdown',
    ]);


    /*
    |--------------------------------------------------------------------------
    | Employees
    |--------------------------------------------------------------------------
    */

    Route::prefix('employees')->group(function () {

        Route::get('/', [
            EmployeeController::class,
            'index',
        ])->middleware('permission:employees.view');


        Route::post('/', [
            EmployeeController::class,
            'store',
        ])->middleware('permission:employees.create');


        Route::get('/{employee}', [
            EmployeeController::class,
            'show',
        ])->middleware('permission:employees.view');


        Route::put('/{employee}', [
            EmployeeController::class,
            'update',
        ])->middleware('permission:employees.update');


        Route::delete('/{employee}', [
            EmployeeController::class,
            'destroy',
        ])->middleware('permission:employees.delete');


        Route::patch('/{employee}/status', [
            EmployeeController::class,
            'toggleStatus',
        ])->middleware('permission:employees.update');

    });


    /*
    |--------------------------------------------------------------------------
    | Departments
    |--------------------------------------------------------------------------
    */

    Route::prefix('departments')->group(function () {

        Route::get('/', [
            DepartmentController::class,
            'index',
        ])->middleware('permission:departments.view');


        Route::post('/', [
            DepartmentController::class,
            'store',
        ])->middleware('permission:departments.create');


        Route::get('/{id}', [
            DepartmentController::class,
            'show',
        ])->middleware('permission:departments.view');


        Route::put('/{id}', [
            DepartmentController::class,
            'update',
        ])->middleware('permission:departments.update');


        Route::patch('/{id}/status', [
            DepartmentController::class,
            'toggleStatus',
        ])->middleware('permission:departments.update');


        Route::delete('/{id}', [
            DepartmentController::class,
            'destroy',
        ])->middleware('permission:departments.delete');

    });


    /*
    |--------------------------------------------------------------------------
    | Designations
    |--------------------------------------------------------------------------
    */

    Route::prefix('designations')->group(function () {

        Route::get('/', [
            DesignationController::class,
            'index',
        ])->middleware('permission:designations.view');


        Route::post('/', [
            DesignationController::class,
            'store',
        ])->middleware('permission:designations.create');


        Route::get('/{id}', [
            DesignationController::class,
            'show',
        ])->middleware('permission:designations.view');


        Route::put('/{id}', [
            DesignationController::class,
            'update',
        ])->middleware('permission:designations.update');


        Route::patch('/{id}/status', [
            DesignationController::class,
            'toggleStatus',
        ])->middleware('permission:designations.update');


        Route::delete('/{id}', [
            DesignationController::class,
            'destroy',
        ])->middleware('permission:designations.delete');

    });

    // Employee payroll
    Route::get('/payroll', [
        PayrollController::class,
        'myPayroll'
    ]);

    Route::get('/payroll/{payroll}', [
        PayrollController::class,
        'myPayrollDetail'
    ]);

    Route::get('/payroll', [PayrollController::class, 'index']);

    Route::get('/payroll/{payroll}', [PayrollController::class, 'show']);
    // HR / Admin payroll
    Route::prefix('admin')->group(function () {

        Route::get('/payroll', [
            PayrollManagementController::class,
            'index'
        ]);

        Route::get('/payroll/{payroll}', [
            PayrollManagementController::class,
            'show'
        ]);

        Route::post('/payroll', [
            PayrollManagementController::class,
            'store'
        ]);

        Route::put('/payroll/{payroll}', [
            PayrollManagementController::class,
            'update'
        ]);

        Route::patch('/payroll/{payroll}/process', [
            PayrollManagementController::class,
            'process'
        ]);

        Route::patch('/payroll/{payroll}/pay', [
            PayrollManagementController::class,
            'markPaid'
        ]);
    });

});