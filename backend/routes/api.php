<?php

use App\Http\Controllers\Api\Auth\AuthController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\EmployeeController;
use App\Http\Controllers\Auth\ForgotPasswordController;
// use App\Http\Controllers\Auth\ResetPasswordController;
use App\Http\Controllers\Api\Profile\ProfileController;
use App\Http\Controllers\Api\Dashboard\DashboardController;

// require __DIR__.'/auth.php';
// require __DIR__.'/employee.php';
// require __DIR__.'/department.php';
// require __DIR__.'/attendance.php';
// require __DIR__.'/payroll.php';
// require __DIR__.'/leave.php';
// require __DIR__.'/recruitment.php';
/*
|--------------------------------------------------------------------------
| Public Authentication Routes
|--------------------------------------------------------------------------
*/

Route::prefix('auth')->group(function () {

    Route::post(
        '/login',
        [AuthController::class, 'login']
    )->middleware('throttle:login');

    Route::post(
        '/forgot-password',
        [AuthController::class, 'forgotPassword']
    );

    Route::post(
        '/reset-password',
        [AuthController::class, 'resetPassword']
    );
});

// Route::prefix('auth')->group(function () {

    // Route::post('/register', [AuthController::class, 'register']);
    // Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')
    ->group(function () {

        Route::prefix('auth')->group(function () {

            Route::get(
                '/me',
                [AuthController::class, 'me']
            );
    Route::middleware('auth:sanctum')->group(function () {

        Route::get('/profile', [ProfileController::class, 'profile']);
        Route::get('/dashboard', [DashboardController::class, 'index']);
        Route::post('/logout', [AuthController::class, 'logout']);

    });

            Route::post(
                '/logout',
                [AuthController::class, 'logout']
            );
        });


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
                        'message' => 'Super Admin dashboard',
                    ]);
                });

            });


        /*
        |--------------------------------------------------------------------------
        | Employee APIs
        |--------------------------------------------------------------------------
        */

        Route::middleware(
            'permission:employees.view'
        )->get(
            '/employees',
            function () {
                return response()->json([
                    'message' => 'Employee list',
                ]);
            }
        );


        Route::middleware(
            'permission:employees.create'
        )->post(
            '/employees',
            function () {
                return response()->json([
                    'message' => 'Employee created',
                ]);
            }
        );


        Route::middleware(
            'permission:employees.update'
        )->put(
            '/employees/{employee}',
            function () {
                return response()->json([
                    'message' => 'Employee updated',
                ]);
            }
        );


        Route::middleware(
            'permission:employees.delete'
        )->delete(
            '/employees/{employee}',
            function () {
                return response()->json([
                    'message' => 'Employee deleted',
                ]);
            }
        );


        /*
        |--------------------------------------------------------------------------
        | Leave
        |--------------------------------------------------------------------------
        */

        Route::middleware(
            'permission:leave.apply'
        )->post(
            '/leaves',
            function () {
                return response()->json([
                    'message' => 'Leave applied',
                ]);
            }
        );


        Route::middleware(
            'permission:leave.approve'
        )->post(
            '/leaves/{leave}/approve',
            function () {
                return response()->json([
                    'message' => 'Leave approved',
                ]);
            }
        );


        /*
        |--------------------------------------------------------------------------
        | Payroll
        |--------------------------------------------------------------------------
        */

        Route::middleware(
            'permission:payroll.view'
        )->get(
            '/payroll',
            function () {
                return response()->json([
                    'message' => 'Payroll list',
                ]);
            }
        );


        Route::middleware(
            'permission:payroll.create'
        )->post(
            '/payroll',
            function () {
                return response()->json([
                    'message' => 'Payroll created',
                ]);
            }
        );


        /*
        |--------------------------------------------------------------------------
        | Reports
        |--------------------------------------------------------------------------
        */

        Route::middleware(
            'permission:reports.view'
        )->get(
            '/reports',
            function () {
                return response()->json([
                    'message' => 'Reports',
                ]);
            }
        );

         Route::get(
            '/employees',
            [EmployeeController::class, 'index']
        )->middleware(
            'permission:employees.view'
        );

        Route::post(
            '/employees',
            [EmployeeController::class, 'store']
        )->middleware(
            'permission:employees.create'
        );

        Route::get(
            '/employees/{employee}',
            [EmployeeController::class, 'show']
        )->middleware(
            'permission:employees.view'
        );

        Route::put(
            '/employees/{employee}',
            [EmployeeController::class, 'update']
        )->middleware(
            'permission:employees.update'
        );

        Route::delete(
            '/employees/{employee}',
            [EmployeeController::class, 'destroy']
        )->middleware(
            'permission:employees.delete'
        );
    });