<?php

use App\Http\Middleware\CheckActiveUser;
use App\Http\Middleware\CheckPermission;
use App\Http\Middleware\CheckRole;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        api: __DIR__ . '/../routes/api.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {

        $middleware->alias([
            'role' => CheckRole::class,
            'permission' => CheckPermission::class,
            'active' => CheckActiveUser::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })

    ->withMiddleware(function (Middleware $middleware): void {

        /*
        |--------------------------------------------------------------------------
        | Sanctum SPA Authentication
        |--------------------------------------------------------------------------
        */

        $middleware->statefulApi();

        /*
        |--------------------------------------------------------------------------
        | API Guest Handling
        |--------------------------------------------------------------------------
        |
        | Do not redirect unauthenticated API requests to
        | route('login'). Return a normal 401 response instead.
        |
        */

        $middleware->redirectGuestsTo(
            fn (Request $request) =>
                $request->is('api/*')
                    ? null
                    : '/login'
        );

    })

    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })

    ->create();