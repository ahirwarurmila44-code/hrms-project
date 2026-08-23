<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DesignationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'department_id' => $this->department_id,

            'department' => $this->whenLoaded(
                'department',
                function () {
                    return [
                        'id' => $this->department->id,
                        'code' => $this->department->code,
                        'name' => $this->department->name,
                    ];
                }
            ),

            'code' => $this->code,

            'name' => $this->name,

            'description' => $this->description,

            'status' => (bool) $this->status,

            'created_at' => $this->created_at?->toISOString(),

            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}