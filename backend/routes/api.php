<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\Auth\AuthController;
use App\Http\Controllers\Auth\ForgotPasswordController;
// use App\Http\Controllers\Auth\ResetPasswordController;
use App\Http\Controllers\Api\Profile\ProfileController;
use App\Http\Controllers\Api\Dashboard\DashboardController;
use App\Http\Controllers\Api\Employees\EmployeeController;
  use App\Http\Controllers\Api\Departments\DepartmentController;

// require __DIR__.'/auth.php';
// require __DIR__.'/employee.php';
// require __DIR__.'/department.php';
// require __DIR__.'/attendance.php';
// require __DIR__.'/payroll.php';
// require __DIR__.'/leave.php';
// require __DIR__.'/recruitment.php';

Route::prefix('auth')->group(function () {

    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {

        Route::get('/profile', [ProfileController::class, 'profile']);
        Route::get('/dashboard', [DashboardController::class, 'index']);
        Route::post('/logout', [AuthController::class, 'logout']);

    });

});

 // Employees Routes
// Route::prefix('employees')->group(function () {

    // Route::get('/', [EmployeeController::class, 'index']);
    // Route::get('/{id}', [EmployeeController::class, 'show']);
    // Route::post('/employees', [EmployeeController::class, 'store']);

    Route::prefix('employees')->group(function () {
        Route::get('/', [EmployeeController::class, 'index']);
        Route::post('/', [EmployeeController::class, 'store']);
        Route::get('/{id}', [EmployeeController::class, 'show']);
        Route::put('/{id}', [EmployeeController::class, 'update']);
        Route::delete('/{id}', [EmployeeController::class, 'destroy']);
    });

// });

Route::get(
    '/departments/dropdown',
    [DepartmentController::class, 'dropdown']
);