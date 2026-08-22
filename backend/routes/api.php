<?php

use App\Http\Controllers\Api\Auth\AuthController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\EmployeeController;
use App\Http\Controllers\Auth\ForgotPasswordController;
// use App\Http\Controllers\Auth\ResetPasswordController;
use App\Http\Controllers\Api\Profile\ProfileController;
use App\Http\Controllers\Api\Dashboard\DashboardController;

// require __DIR__.'/auth.php';
Route::prefix('auth')->group(function () {

    // Public
    Route::post('/login', [
        AuthController::class,
        'login'
    ]);

    Route::post('/register', [
        AuthController::class,
        'register'
    ]);

    Route::post('/forgot-password', [
        AuthController::class,
        'forgotPassword'
    ]);

    Route::post('/reset-password', [
        AuthController::class,
        'resetPassword'
    ]);


    // Protected authentication
    Route::middleware('auth:sanctum')->group(function () {

        Route::get('/me', [
            AuthController::class,
            'me'
        ]);

        Route::get('/profile', [
            ProfileController::class,
            'profile'
        ]);

        Route::post('/logout', [
            AuthController::class,
            'logout'
        ]);

    });
});


/**
 * Dashboard
 */
Route::middleware('auth:sanctum')->group(function () {

    Route::get('/dashboard', [
        DashboardController::class,
        'dashboard'
    ]);

});

/*
|--------------------------------------------------------------------------
| Protected API Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->group(function () {

    Route::get('/dashboard', [DashboardController::class, 'dashboard']);

    /*
    |--------------------------------------------------------------------------
    | Super Admin
    |--------------------------------------------------------------------------
    */

    Route::middleware('role:super_admin')
        ->prefix('admin')
        ->group(function () {

            Route::get('/dashboard', function () {
                return response()->json([
                    'success' => true,
                    'message' => 'Super Admin dashboard',
                ]);
            });

        });


    /*
    |--------------------------------------------------------------------------
    | Employee Management
    |--------------------------------------------------------------------------
    */

    Route::get('/employees', [EmployeeController::class, 'index'])
        ->middleware('permission:employees.view');

    Route::post('/employees', [EmployeeController::class, 'store'])
        ->middleware('permission:employees.create');

    Route::get('/employees/{employee}', [EmployeeController::class, 'show'])
        ->middleware('permission:employees.view');

    Route::put('/employees/{employee}', [EmployeeController::class, 'update'])
        ->middleware('permission:employees.update');

    Route::delete('/employees/{employee}', [EmployeeController::class, 'destroy'])
        ->middleware('permission:employees.delete');


    /*
    |--------------------------------------------------------------------------
    | Leave Management
    |--------------------------------------------------------------------------
    */

    Route::post('/leaves', function () {
        return response()->json([
            'success' => true,
            'message' => 'Leave applied',
        ]);
    })->middleware('permission:leave.apply');

    Route::post('/leaves/{leave}/approve', function () {
        return response()->json([
            'success' => true,
            'message' => 'Leave approved',
        ]);
    })->middleware('permission:leave.approve');


    /*
    |--------------------------------------------------------------------------
    | Payroll
    |--------------------------------------------------------------------------
    */

    Route::get('/payroll', function () {
        return response()->json([
            'success' => true,
            'message' => 'Payroll list',
        ]);
    })->middleware('permission:payroll.view');

    Route::post('/payroll', function () {
        return response()->json([
            'success' => true,
            'message' => 'Payroll created',
        ]);
    })->middleware('permission:payroll.create');


    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    Route::get('/reports', function () {
        return response()->json([
            'success' => true,
            'message' => 'Reports',
        ]);
    })->middleware('permission:reports.view');

});