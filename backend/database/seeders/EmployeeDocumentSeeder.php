<?php

namespace Database\Seeders;

use App\Models\Employee;
use App\Models\EmployeeDocument;
use Illuminate\Database\Seeder;

class EmployeeDocumentSeeder extends Seeder
{
    public function run(): void
    {
        $employees = Employee::pluck('id');

        if ($employees->isEmpty()) {
            $this->command->warn(
                'No employees found. Employee document seeding skipped.'
            );

            return;
        }

        $documentTypes = [
            'Aadhaar',
            'PAN',
            'Passport',
            'Driving License',
            'Resume',
            'Offer Letter',
            'Experience Letter',
        ];

        $records = [];

        /*
        |--------------------------------------------------------------------------
        | Create 20 employee documents
        |--------------------------------------------------------------------------
        */

        for ($i = 0; $i < 20; $i++) {
            $records[] = [
                'employee_id' => $employees->random(),

                'document_type' => fake()->randomElement(
                    $documentTypes
                ),

                'document_name' => fake()->words(
                    3,
                    true
                ) . '.pdf',

                'file_path' => 'employee-documents/'
                    . fake()->uuid()
                    . '.pdf',

                'mime_type' => 'application/pdf',

                'file_size' => fake()->numberBetween(
                    10000,
                    5000000
                ),

                'expiry_date' => fake()
                    ->optional()
                    ->dateTimeBetween(
                        'now',
                        '+5 years'
                    )
                        ?->format('Y-m-d'),

                'created_at' => now(),
                'updated_at' => now(),
            ];
        }

        EmployeeDocument::insert($records);

        $this->command->info(
            count($records)
            . ' employee documents created.'
        );
    }
}