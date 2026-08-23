<?php

use App\Http\Controllers\Api\Auth\AuthController;
<<<<<<< HEAD
=======
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\EmployeeController;
use App\Http\Controllers\Auth\ForgotPasswordController;
// use App\Http\Controllers\Auth\ResetPasswordController;
>>>>>>> origin/main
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

});






// require __DIR__.'/auth.php';
<<<<<<< HEAD
// require __DIR__.'/employee.php';
// require __DIR__.'/department.php';
// require __DIR__.'/attendance.php';
// require __DIR__.'/payroll.php';
// require __DIR__.'/leave.php';
// require __DIR__.'/recruitment.php';
=======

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
});
/*
|--------------------------------------------------------------------------
| Protected API Routes
|--------------------------------------------------------------------------
*/

// Route::middleware('auth:sanctum')->group(function () {

//     Route::middleware('role:super_admin')
//         ->prefix('admin')
//         ->group(function () {

//             Route::get('/dashboard', function () {
//                 return response()->json([
//                     'success' => true,
//                     'message' => 'Super Admin dashboard',
//                 ]);
//             });

//         });

//     Route::get('/employees', [EmployeeController::class, 'index'])
//         ->middleware('permission:employees.view');

//     Route::post('/employees', [EmployeeController::class, 'store'])
//         ->middleware('permission:employees.create');

//     Route::get('/employees/{employee}', [EmployeeController::class, 'show'])
//         ->middleware('permission:employees.view');

//     Route::put('/employees/{employee}', [EmployeeController::class, 'update'])
//         ->middleware('permission:employees.update');

//     Route::delete('/employees/{employee}', [EmployeeController::class, 'destroy'])
//         ->middleware('permission:employees.delete');

//     Route::post('/leaves', function () {
//         return response()->json([
//             'success' => true,
//             'message' => 'Leave applied',
//         ]);
//     })->middleware('permission:leave.apply');

//     Route::post('/leaves/{leave}/approve', function () {
//         return response()->json([
//             'success' => true,
//             'message' => 'Leave approved',
//         ]);
//     })->middleware('permission:leave.approve');

//     Route::get('/payroll', function () {
//         return response()->json([
//             'success' => true,
//             'message' => 'Payroll list',
//         ]);
//     })->middleware('permission:payroll.view');

//     Route::post('/payroll', function () {
//         return response()->json([
//             'success' => true,
//             'message' => 'Payroll created',
//         ]);
//     })->middleware('permission:payroll.create');

//     Route::get('/reports', function () {
//         return response()->json([
//             'success' => true,
//             'message' => 'Reports',
//         ]);
//     })->middleware('permission:reports.view');

// });
>>>>>>> origin/main
