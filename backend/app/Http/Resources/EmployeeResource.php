<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EmployeeResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [

            'id' => $this->id,

            'employee_code' => $this->employee_code,

            'first_name' => $this->first_name,

            'last_name' => $this->last_name,

            'full_name' => trim($this->first_name.' '.$this->last_name),

            'email' => $this->email,

            'phone' => $this->phone,

            'photo_url' => $this->photo
                ? asset('storage/'.$this->photo)
                : null,

            'gender' => $this->gender,

            'status' => $this->status,

            // ADD THIS
            'dob' => optional($this->dob)->format('Y-m-d'),

            'joining_date' => optional($this->joining_date)
                ->format('Y-m-d'),

            'department' => $this->whenLoaded('department', function () {
                return [
                    'id' => $this->department->id,
                    'name' => $this->department->name,
                ];
            }),

            'designation' => $this->whenLoaded('designation', function () {
                return [
                    'id' => $this->designation->id,
                    'name' => $this->designation->name,
                ];
            }),

            'manager' => $this->whenLoaded('manager', function () {
                return [
                    'id' => $this->manager->id,
                    'name' => trim(
                        $this->manager->first_name.' '.$this->manager->last_name
                    ),
                ];
            }),

        ];
    }
}