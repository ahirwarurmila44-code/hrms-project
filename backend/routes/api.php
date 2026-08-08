<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\Auth\AuthController;
use App\Http\Controllers\Api\Profile\ProfileController;
use App\Http\Controllers\Api\Dashboard\DashboardController;
use App\Http\Controllers\Api\Employees\EmployeeController;
use App\Http\Controllers\Api\Departments\DepartmentController;
use App\Http\Controllers\Api\Designations\DesignationController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
// Route::match(['GET', 'POST'], '/login', [AuthController::class, 'login']);

// how to use @can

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

        Route::patch('/{id}/status',[EmployeeController::class, 'toggleStatus']);

    });

    Route::get(
        '/departments/dropdown',
        [DepartmentController::class, 'dropdown']
    );

    Route::get(
        '/designations/dropdown',
        [DesignationController::class, 'dropdown']
    );

    Route::prefix('departments')->group(function () {

        Route::get(
            '/',
            [DepartmentController::class, 'index']
        );

        Route::post(
            '/',
            [DepartmentController::class, 'store']
        );

        Route::get(
            '/{id}',
            [DepartmentController::class, 'show']
        );

        Route::put(
            '/{id}',
            [DepartmentController::class, 'update']
        );

        Route::delete(
            '/{id}',
            [DepartmentController::class, 'destroy']
        );

    });

});






// require __DIR__.'/auth.php';
// require __DIR__.'/employee.php';
// require __DIR__.'/department.php';
// require __DIR__.'/attendance.php';
// require __DIR__.'/payroll.php';
// require __DIR__.'/leave.php';
// require __DIR__.'/recruitment.php';