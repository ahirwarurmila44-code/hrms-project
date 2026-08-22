<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'name' => $this->name,

            'email' => $this->email,

            'phone' => $this->phone,

            'is_active' => $this->is_active,

            'role' => $this->whenLoaded(
                'role',
                fn() => [
                    'id' => $this->role->id,

                    'name' => $this->role->name,

                    'slug' => $this->role->slug,

                    'permissions' =>
                        $this->role->permissions
                            ->map(
                                fn($permission) =>
                                $permission->slug
                            )
                            ->values()
                            ->all(),
                ]
            ),

            'created_at' =>
                $this->created_at?->toISOString(),

            'updated_at' =>
                $this->updated_at?->toISOString(),
        ];
    }
}