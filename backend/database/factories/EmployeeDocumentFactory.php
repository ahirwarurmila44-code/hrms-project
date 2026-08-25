<?php

namespace Database\Factories;

use App\Models\Employee;
use App\Models\EmployeeDocument;
use Illuminate\Database\Eloquent\Factories\Factory;

class EmployeeDocumentFactory extends Factory
{
    protected $model = EmployeeDocument::class;

    public function definition(): array
    {
        return [
            'employee_id' => Employee::factory(),

            'document_type' => fake()->randomElement([
                'Aadhaar',
                'PAN',
                'Passport',
                'Driving License',
                'Resume',
                'Offer Letter',
                'Experience Letter',
            ]),

            'document_name' => fake()->words(3, true) . '.pdf',

            'file_path' => 'employee-documents/'
                . fake()->uuid()
                . '.pdf',

            'mime_type' => 'application/pdf',

            'file_size' => fake()->numberBetween(
                10000,
                5000000
            ),

            'expiry_date' => fake()->optional()->dateTimeBetween(
                'now',
                '+5 years'
            )?->format('Y-m-d'),
        ];
    }
}