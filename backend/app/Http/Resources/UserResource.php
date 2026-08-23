<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array {

    /**
     * @return array<string, mixed>
     */
        return [
            'id' => $this->id,

            'name' => $this->name,

            'email' => $this->email,

            'phone' => $this->phone,

            'is_active' =>
                $this->is_active,

            'role' => $this->whenLoaded(
                'role',
                function () {

                    return [
                        'id' =>
                            $this->role->id,

                        'name' =>
                            $this->role->name,

                        'slug' =>
                            $this->role->slug,

                        'permissions' =>
                            $this->role
                                ->permissions
                                ->pluck('slug')
                                ->values(),
                    ];
                }
            ),
        ];
    }
}