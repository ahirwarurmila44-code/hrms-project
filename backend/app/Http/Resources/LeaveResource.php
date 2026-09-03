<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class LeaveResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'employee_id' => $this->employee_id,

            'leave_type' => $this->leave_type,

            'leave_type_name' => $this->leaveType?->name,

            'leave_type_details' => $this->whenLoaded(
                'leaveType',
                function () {
                    return [
                        'id' => $this->leaveType->id,
                        'name' => $this->leaveType->name,
                        'code' => $this->leaveType->code,
                        'days_allowed' => $this->leaveType->days_allowed,
                        'is_paid' => $this->leaveType->is_paid,
                    ];
                }
            ),

            'start_date' => $this->start_date?->format('Y-m-d'),

            'end_date' => $this->end_date?->format('Y-m-d'),

            'days' => $this->start_date && $this->end_date
                ? $this->start_date->diffInDays($this->end_date) + 1
                : 0,

            'reason' => $this->reason,

            'status' => $this->status,

            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}