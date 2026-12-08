<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

    'sumopod' => [
        'base_url' => env('SUMOPOD_BASE_URL', 'https://api-pay.sumopod.com'),
        'api_key' => env('SUMOPOD_API_KEY'),
        'webhook_token' => env('SUMOPOD_WEBHOOK_TOKEN'),
        'webhook_secret' => env('SUMOPOD_WEBHOOK_SECRET'),
        // Max age (seconds) of a signed webhook delivery before it is rejected as a replay.
        'webhook_tolerance' => env('SUMOPOD_WEBHOOK_TOLERANCE', 600),
        // Public base URL where buyers are redirected after payment (SumoPod rejects localhost).
        'return_base_url' => env('SUMOPOD_RETURN_BASE_URL', env('APP_URL')),
    ],

];
