<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\Auth\AuthController;
use App\Http\Controllers\Api\Profile\ProfileController;
use App\Http\Controllers\Api\Dashboard\DashboardController;
use App\Http\Controllers\Api\Employees\EmployeeController;
use App\Http\Controllers\Api\Departments\DepartmentController;
use App\Http\Controllers\Api\Designations\DesignationController;


Route::middleware('auth:sanctum')->group(function () {

    Route::get('/profile', [ProfileController::class, 'profile']);
    Route::get('/dashboard', [DashboardController::class, 'index']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::prefix('employees')->group(function () {

        Route::get('/', [EmployeeController::class, 'index']);
        Route::post('/', [EmployeeController::class, 'store']);
        Route::get('/{id}', [EmployeeController::class, 'show']);
        Route::put('/{id}', [EmployeeController::class, 'update']);
        Route::delete('/{id}', [EmployeeController::class, 'destroy']);
        Route::patch('/{id}/status', [EmployeeController::class, 'toggleStatus']);

    });

    /*
    |--------------------------------------------------------------------------
    | Dropdown routes MUST come before /{id}
    |--------------------------------------------------------------------------
    */

    Route::get('/departments/dropdown', [
        DepartmentController::class,
        'dropdown'
    ]);

    Route::get('/designations/dropdown', [
        DesignationController::class,
        'dropdown'
    ]);

    Route::prefix('departments')->group(function () {

        Route::get('/', [DepartmentController::class, 'index']);
        Route::post('/', [DepartmentController::class, 'store']);
        Route::get('/{id}', [DepartmentController::class, 'show']);
        Route::put('/{id}', [DepartmentController::class, 'update']);
        Route::patch('/{id}/status', [DepartmentController::class, 'toggleStatus']);
        Route::delete('/{id}', [DepartmentController::class, 'destroy']);
        

    });

     Route::prefix('designations')->group(function () { 
         Route::get(
            '/',
            [DesignationController::class, 'index']
        );

        Route::post(
            '/',
            [DesignationController::class, 'store']
        );

        Route::get(
            '/{id}',
            [DesignationController::class, 'show']
        );

        Route::put(
            '/{id}',
            [DesignationController::class, 'update']
        );

        Route::patch(
            '/{id}/status',
            [DesignationController::class, 'toggleStatus']
        );

        Route::delete(
            '/{id}',
            [DesignationController::class, 'destroy']
        );
    
    });
});