<?php
declare(strict_types=1);

require_once __DIR__ . '/../auth.php';

if ($method !== 'GET') jsonResponse(['error' => 'Méthode non autorisée'], 405);

$payload = requireAuth();

$pdo = getDB();
$stmt = $pdo->prepare('SELECT id, email, full_name FROM ' . table('users') . ' WHERE id = ?');
$stmt->execute([$payload['user_id']]);
$user = $stmt->fetch();

if (!$user) jsonResponse(['error' => 'Utilisateur non trouvé'], 404);

$stmt = $pdo->prepare('SELECT role FROM ' . table('user_roles') . ' WHERE user_id = ? AND role = ?');
$stmt->execute([$user['id'], 'admin']);
$isAdmin = (bool) $stmt->fetch();

jsonResponse([
    'user' => [
        'id' => $user['id'],
        'email' => $user['email'],
        'full_name' => $user['full_name'],
        'is_admin' => $isAdmin,
    ],
]);
