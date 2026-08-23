<?php

namespace App\Traits;

use Illuminate\Http\JsonResponse;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

trait ApiResponse
{
    protected function success(mixed $data = null,string $message = 'Success', int $status = 200): JsonResponse {

        return response()->json([
            'success' => true,
            'message' => $message,
            'data' => $data,
        ], $status);

    }


    // protected function error(
    //     string $message,
    //     int $status = 400,

    /**
     * Error Response
     */
    // protected function errorResponse(
    //     string $message = 'Something went wrong.',
    //     int $status = 500,
    protected function error(string $message, int $status = 400, mixed $errors = null): JsonResponse {

        return response()->json([
            'success' => false,
            'message' => $message,
            'errors' => $errors,
        ], $status);

    }

    /**
     * Paginated Response
     */
    protected function paginatedResponse(
        LengthAwarePaginator $paginator,
        mixed $data,
        string $message = 'Data fetched successfully.'
    ): JsonResponse {

        return response()->json([

            'success' => true,

            'message' => $message,

            'data' => $data,

            'meta' => [

                'current_page' => $paginator->currentPage(),

                'last_page' => $paginator->lastPage(),

                'per_page' => $paginator->perPage(),

                'total' => $paginator->total(),

                'from' => $paginator->firstItem(),

                'to' => $paginator->lastItem(),

            ],

            'links' => [

                'first' => $paginator->url(1),

                'last' => $paginator->url($paginator->lastPage()),

                'previous' => $paginator->previousPageUrl(),

                'next' => $paginator->nextPageUrl(),

            ]

        ]);

    }
}