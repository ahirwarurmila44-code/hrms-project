<?php

namespace App\Models;

use Illuminate\Contracts\Auth\CanResetPassword;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable implements CanResetPassword
{
    use HasApiTokens;
    use HasFactory;
    use Notifiable;
    use HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'password',
        'role_id',
        'is_active',
        //  'status',
    ];

    // id
    // role_id
    // department_id=============================
    // name
    // email
    // phone
    // password
    // status           (active/inactive)
    // last_login_at ==============================
    // email_verified_at=======================
    // remember_token
    // created_at
    // updated_at

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
        'is_active' => 'boolean',
    ];

    // public function role(): BelongsTo
    protected function casts(): array
    {
        return $this->belongsTo(Role::class);
    }

    public function hasRole(string|array $roles): bool
    {
        if (!$this->role) {
            return false;
        }

        if (is_string($roles)) {
            $roles = [$roles];
        }

        return in_array(
            $this->role->slug,
            $roles,
            true
        );
    }

    public function hasPermission(string $permission): bool
    {
        if (!$this->role) {
            return false;
        }

        if ($this->role->slug === 'super_admin') {
            return true;
        }

        return $this->role
            ->permissions()
            ->where('slug', $permission)
            ->exists();
    }

    public function hasAnyPermission(array $permissions): bool
    {
        foreach ($permissions as $permission) {
            if ($this->hasPermission($permission)) {
                return true;
            }
        }

        return false;
    }
    public function role(): BelongsTo
    {
        return $this->belongsTo(Role::class);
    }
}