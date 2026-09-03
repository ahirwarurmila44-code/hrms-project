<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use App\Repositories\UserRepository;
use App\Repositories\Contracts\UserRepositoryInterface;
use App\Models\Employee;
use App\Models\Leave;
use App\Models\User;
use App\Models\PayrollRun;
use App\Policies\EmployeePolicy;
use App\Policies\LeavePolicy;
use App\Policies\PayrollPolicy;
use Illuminate\Support\Facades\Gate;
use App\Repositories\Contracts\EmployeeRepositoryInterface;
use App\Repositories\EmployeeRepository;
use App\Repositories\Contracts\DepartmentRepositoryInterface;
use App\Repositories\DepartmentRepository;
use App\Repositories\DesignationRepository;
use App\Repositories\Contracts\DesignationRepositoryInterface;
use App\Repositories\DashboardRepository;
use App\Repositories\Contracts\DashboardRepositoryInterface;
use App\Repositories\Contracts\PayrollRepositoryInterface;
use App\Repositories\PayrollRepository;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(DashboardRepositoryInterface::class, DashboardRepository::class);
        $this->app->bind(
            UserRepositoryInterface::class,
            UserRepository::class
        );

         $this->app->bind(
            DesignationRepositoryInterface::class,
            DesignationRepository::class
        );

        $this->app->bind(
            DepartmentRepositoryInterface::class,
            DepartmentRepository::class
        );

        $this->app->bind(
            EmployeeRepositoryInterface::class,
            EmployeeRepository::class
        );

        $this->app->bind(
            PayrollRepositoryInterface::class,
            PayrollRepository::class
        );

        // $this->app->bind(
        //     UserRepositoryInterface::class,
        //     UserRepository::class
        // );
    }

    public function boot(): void
    {
        Gate::before(
            function (User $user) {

                return $user->isSuperAdmin()
                    ? true
                    : null;
            }
        );

        Gate::define(
            'manage-employees',
            function (User $user) {

                return $user->hasPermission(
                    'employees.manage'
                );
            }
        );

        Gate::define(
            'view-reports',
            function (User $user) {

                return $user->hasPermission(
                    'reports.view'
                );
            }
        );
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