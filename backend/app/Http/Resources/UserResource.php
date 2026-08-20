<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
   
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    // public function toArray(Request $request): array
    // {
    //     return parent::toArray($request);
    // }

    public function toArray(Request $request): array
    {
        return [

            'id' => $this->id,

            'name' => $this->name,

            'email' => $this->email,

            'is_active' => $this->is_active,

            'role' => $this->role ? [
                'id' => $this->role->id,
                'name' => $this->role->name,
                'slug' => $this->role->slug,
            ] : null,

            'permissions' => $this->role
                ? $this->role->permissions
                    ->pluck('slug')
                    ->values()
                : [],

            'created_at' => $this->created_at,
            'phone' => $this->phone,

            'role' => $this->role?->name,

            'status' => $this->status,

            'created_at' => $this->created_at,

        ];
    }
}