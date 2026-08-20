<?php

// return [

//    'paths' => [
//     'api/*',
//     'sanctum/csrf-cookie',
// ],

// 'allowed_origins' => [
//     'http://127.0.0.1:5173',
// ],

// 'allowed_methods' => ['*'],

// 'allowed_headers' => ['*'],

// 'supports_credentials' => true,

// ];

// return [

//     'paths' => [
//         'api/*',
//         'sanctum/csrf-cookie',
//     ],
return [

    'paths' => ['api/*', 'auth/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => [
        'http://127.0.0.1:5173',
        'http://localhost:5173',
    ],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true,

];