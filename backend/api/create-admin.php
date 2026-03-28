<?php
declare(strict_types=1);

require_once __DIR__ . '/../config.php';

if ($method !== 'POST') jsonResponse(['error' => 'Méthode non autorisée'], 405);

$input = getJsonInput();
$email = trim($input['email'] ?? '');
$password = $input['password'] ?? '';

if (!$email || !$password) {
    jsonResponse(['error' => 'Email et mot de passe requis'], 400);
}

if (strlen($password) < 8) {
    jsonResponse(['error' => 'Le mot de passe doit contenir au moins 8 caractères'], 400);
}

$pdo = getDB();

// Check if user exists
$stmt = $pdo->prepare('SELECT id FROM ' . table('users') . ' WHERE email = ?');
$stmt->execute([$email]);
if ($stmt->fetch()) {
    jsonResponse(['error' => 'Un utilisateur avec cet email existe déjà'], 400);
}

$userId = sprintf('%s-%s-%s-%s-%s',
    bin2hex(random_bytes(4)),
    bin2hex(random_bytes(2)),
    bin2hex(random_bytes(2)),
    bin2hex(random_bytes(2)),
    bin2hex(random_bytes(6))
);

$hash = password_hash($password, PASSWORD_BCRYPT);

$stmt = $pdo->prepare('INSERT INTO ' . table('users') . ' (id, email, password_hash) VALUES (?, ?, ?)');
$stmt->execute([$userId, $email, $hash]);

$stmt = $pdo->prepare('INSERT INTO ' . table('user_roles') . ' (user_id, role) VALUES (?, ?)');
$stmt->execute([$userId, 'admin']);

jsonResponse(['success' => true, 'user_id' => $userId], 201);
