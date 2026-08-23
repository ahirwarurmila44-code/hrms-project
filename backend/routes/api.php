<?php

use App\Http\Controllers\Api\Auth\AuthController;
use Illuminate\Support\Facades\Route;
// use App\Http\Controllers\Api\EmployeeController;
use App\Http\Controllers\Auth\ForgotPasswordController;
// use App\Http\Controllers\Auth\ResetPasswordController;
use App\Http\Controllers\Api\Profile\ProfileController;
use App\Http\Controllers\Api\Dashboard\DashboardController;
// use App\Http\Controllers\Auth\ResetPasswordController;
use App\Http\Controllers\Api\Employees\EmployeeController;
use App\Http\Controllers\Api\Departments\DepartmentController;
use App\Http\Controllers\Api\Designations\DesignationController;

// require __DIR__.'/auth.php';

/*
|--------------------------------------------------------------------------
| Public Authentication
|--------------------------------------------------------------------------
*/

Route::prefix('auth')->group(function () {

    Route::post(
        '/login',
        [AuthController::class, 'login']
    );

    Route::post(
        '/register',
        [AuthController::class, 'register']
    );
});


/*
|--------------------------------------------------------------------------
| Authenticated Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:sanctum', 'active',])->group(function () {

    /*
    |--------------------------------------------------------------------------
    | Authentication
    |--------------------------------------------------------------------------
    */

    Route::prefix('auth')->group(function () {

        Route::get(
            '/me',
            [AuthController::class, 'me']
        );

        Route::post(
            '/logout',
            [AuthController::class, 'logout']
        );
    });


    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    Route::get(
        '/dashboard',
        [DashboardController::class, 'dashboard']
    );


    /*
    |--------------------------------------------------------------------------
    | Employees
    |--------------------------------------------------------------------------
    */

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
    // add after in main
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

// <!-- not working below -->  =========================================================================

// how to use @can

    /*
    |--------------------------------------------------------------------------
    | Employees
    |--------------------------------------------------------------------------
    */

    // Route::get(
    //     '/employees',
    //     [EmployeeController::class, 'index']
    // )->middleware(
    //     'permission:employees.view'
    // );

    // Route::post(
    //     '/employees',
    //     [EmployeeController::class, 'store']
    // )->middleware(
    //     'permission:employees.create'
    // );

    // Route::get(
    //     '/employees/{employee}',
    //     [EmployeeController::class, 'show']
    // )->middleware(
    //     'permission:employees.view'
    // );

    // Route::put(
    //     '/employees/{employee}',
    //     [EmployeeController::class, 'update']
    // )->middleware(
    //     'permission:employees.update'
    // );

    // Route::delete(
    //     '/employees/{employee}',
    //     [EmployeeController::class, 'destroy']
    // )->middleware(
    //     'permission:employees.delete'
    // );
// });

// });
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