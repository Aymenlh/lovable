<?php
declare(strict_types=1);

require_once __DIR__ . '/../auth.php';

if ($method !== 'POST') jsonResponse(['error' => 'Méthode non autorisée'], 405);

$input = getJsonInput();
$email = trim($input['email'] ?? '');
$password = $input['password'] ?? '';

if (!$email || !$password) {
    jsonResponse(['error' => 'Email et mot de passe requis'], 400);
}

$pdo = getDB();
$stmt = $pdo->prepare('SELECT id, email, password_hash, full_name FROM ' . table('users') . ' WHERE email = ?');
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password_hash'])) {
    jsonResponse(['error' => 'Email ou mot de passe incorrect'], 401);
}

// Check admin role
$stmt = $pdo->prepare('SELECT role FROM ' . table('user_roles') . ' WHERE user_id = ? AND role = ?');
$stmt->execute([$user['id'], 'admin']);
$role = $stmt->fetch();

$token = createJWT([
    'user_id' => $user['id'],
    'email' => $user['email'],
    'is_admin' => (bool) $role,
]);

jsonResponse([
    'token' => $token,
    'user' => [
        'id' => $user['id'],
        'email' => $user['email'],
        'full_name' => $user['full_name'],
        'is_admin' => (bool) $role,
    ],
]);
