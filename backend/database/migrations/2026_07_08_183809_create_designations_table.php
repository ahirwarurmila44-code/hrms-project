<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('designations', function (Blueprint $table) {

            $table->id();

            $table->foreignId('department_id')
                ->constrained('departments')
                ->cascadeOnUpdate()
                ->restrictOnDelete();

            $table->string('code', 50);

            $table->string('name', 150);

            $table->text('description')->nullable();

            $table->boolean('status')
                ->default(true);

            $table->timestamps();
            $table->softDeletes();

            $table->unique([
                'department_id',
                'code'
            ]);

            $table->index('department_id');
            $table->index('status');
            $table->index('name');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('designations');
    }
};