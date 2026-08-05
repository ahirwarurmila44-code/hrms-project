<?php

namespace App\Http\Controllers\Api\Designations;

use App\Http\Controllers\Controller;
use App\Models\Designation;
use Illuminate\Http\JsonResponse;

class DesignationController extends Controller
{
    public function dropdown(): JsonResponse
    {
        $designations = Designation::select(
                'id',
                'name'
            )
            ->orderBy('name')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $designations
        ]);
    }
}