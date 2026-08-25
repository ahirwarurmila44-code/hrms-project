<?php

namespace Database\Seeders;

use App\Models\Department;
use App\Models\Designation;
use App\Models\Employee;
use Illuminate\Database\Seeder;

class EmployeeSeeder extends Seeder
{
    public function run(): void
    {
        $it = Department::where('code', 'IT')->first();
        $hr = Department::where('code', 'HR')->first();
        $finance = Department::where('code', 'FIN')->first();

        $developer = Designation::where('code', 'DEV')->first();
        $seniorDeveloper = Designation::where('code', 'SR-DEV')->first();
        $hrManager = Designation::where('code', 'HR-MGR')->first();
        $accountant = Designation::where('code', 'ACC')->first();

        Employee::updateOrCreate(
            ['employee_code' => 'EMP001'],
            [
                'first_name' => 'John',
                'last_name' => 'Developer',
                'email' => 'john@example.com',
                'phone' => '9876543210',
                'gender' => 'male',
                'department_id' => $it->id,
                'designation_id' => $developer->id,
                'joining_date' => '2025-01-10',
                'employment_status' => 'active',
                'basic_salary' => 45000,
            ]
        );

        Employee::updateOrCreate(
            ['employee_code' => 'EMP002'],
            [
                'first_name' => 'Sarah',
                'last_name' => 'Manager',
                'email' => 'sarah@example.com',
                'phone' => '9876543211',
                'gender' => 'female',
                'department_id' => $hr->id,
                'designation_id' => $hrManager->id,
                'joining_date' => '2024-06-15',
                'employment_status' => 'active',
                'basic_salary' => 65000,
            ]
        );

        Employee::updateOrCreate(
            ['employee_code' => 'EMP003'],
            [
                'first_name' => 'Mike',
                'last_name' => 'Senior',
                'email' => 'mike@example.com',
                'phone' => '9876543212',
                'gender' => 'male',
                'department_id' => $it->id,
                'designation_id' => $seniorDeveloper->id,
                'joining_date' => '2023-03-20',
                'employment_status' => 'active',
                'basic_salary' => 80000,
            ]
        );

        Employee::updateOrCreate(
            ['employee_code' => 'EMP004'],
            [
                'first_name' => 'Emma',
                'last_name' => 'Accountant',
                'email' => 'emma@example.com',
                'phone' => '9876543213',
                'gender' => 'female',
                'department_id' => $finance->id,
                'designation_id' => $accountant->id,
                'joining_date' => '2024-02-01',
                'employment_status' => 'active',
                'basic_salary' => 50000,
            ]
        );
    }
}