<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PayrollResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'employee_id' => $this->employee_id,

            'employee' => $this->whenLoaded(
                'employee',
                function () {
                    return [
                        'id' => $this->employee->id,
                        'employee_code' => $this->employee->employee_code,
                        'first_name' => $this->employee->first_name,
                        'last_name' => $this->employee->last_name,
                        'name' => trim(
                            $this->employee->first_name . ' ' .
                            $this->employee->last_name
                        ),
                        'email' => $this->employee->email,
                        'phone' => $this->employee->phone,
                    ];
                }
            ),

            'month' => $this->month,

            'year' => $this->year,

            'period' => sprintf(
                '%02d/%d',
                $this->month,
                $this->year
            ),

            'basic_salary' => $this->basic_salary,

            'allowances' => $this->allowances,

            'deductions' => $this->deductions,

            'gross_salary' => $this->gross_salary,

            'net_salary' => $this->net_salary,

            'working_days' => $this->working_days,

            'present_days' => $this->present_days,

            'paid_days' => $this->paid_days,

            'payment_date' => $this->payment_date?->format('Y-m-d'),

            'status' => $this->status,

            'remarks' => $this->remarks,

            'created_at' => $this->created_at?->toISOString(),

            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}