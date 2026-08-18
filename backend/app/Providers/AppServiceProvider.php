<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use App\Models\Employee;
use App\Models\Leave;
use App\Models\PayrollRun;
use App\Policies\EmployeePolicy;
use App\Policies\LeavePolicy;
use App\Policies\PayrollPolicy;
use Illuminate\Support\Facades\Gate;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    // public function boot(): void
    // {
    //     RateLimiter::for('login', function (Request $request) {
    //         return Limit::perMinute(5)
    //             ->by(
    //                 strtolower(
    //                     $request->input('email')
    //                 ) . '|' .
    //                 $request->ip()
    //             );
    //     });
    // }

    public function boot(): void
    {
        RateLimiter::for('login', function (Request $request) {
            return Limit::perMinute(5)
                ->by(
                    strtolower(
                        $request->input('email')
                    ) . '|' .
                    $request->ip()
                );
        });

        Gate::policy(
            Employee::class,
            EmployeePolicy::class
        );

        Gate::policy(
            Leave::class,
            LeavePolicy::class
        );

        Gate::policy(
            PayrollRun::class,
            PayrollPolicy::class
        );
    }
}