<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | supports_credentials MUST be true when the frontend sends
    | withCredentials: true (cookie / Authorization header forwarding).
    | When it is true, allowed_origins cannot be ['*'] — it must list
    | the exact origin(s) of the frontend.
    |
    | Add extra origins to the FRONTEND_URL env var or extend the array
    | for staging/production domains.
    |
    */

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => [
        env('FRONTEND_URL', 'http://localhost:5173'),
    ],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true,

];
