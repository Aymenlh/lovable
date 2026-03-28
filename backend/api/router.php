<?php
declare(strict_types=1);

require_once __DIR__ . '/../config.php';

corsHeaders();

$route = $_GET['route'] ?? '';
$method = $_SERVER['REQUEST_METHOD'];

// Routing simple
match (true) {
    str_starts_with($route, 'auth/login')       => require __DIR__ . '/auth-login.php',
    str_starts_with($route, 'auth/me')           => require __DIR__ . '/auth-me.php',
    str_starts_with($route, 'client-requests')   => require __DIR__ . '/client-requests.php',
    str_starts_with($route, 'site-content')      => require __DIR__ . '/site-content.php',
    str_starts_with($route, 'chat')              => require __DIR__ . '/chat.php',
    str_starts_with($route, 'create-admin')      => require __DIR__ . '/create-admin.php',
    default => jsonResponse(['error' => 'Route non trouvée'], 404),
};
