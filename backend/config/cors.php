<?php

return [

    /*
     * Chemins pour lesquels le CORS est actif.
     */
    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    /*
     * En production, remplace '*' par l'URL exacte du frontend Angular.
     * Ex: 'allowed_origins' => ['https://antigaspi-front.vercel.app']
     */
    'allowed_origins' => ['*'],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true,
];
