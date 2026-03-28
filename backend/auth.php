<?php
declare(strict_types=1);

/**
 * Fonctions d'authentification JWT simplifiées (sans dépendance externe)
 * Compatible PHP 8.1+
 */

require_once __DIR__ . '/config.php';

function base64UrlEncode(string $data): string
{
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function base64UrlDecode(string $data): string
{
    return base64_decode(strtr($data, '-_', '+/'));
}

function createJWT(array $payload): string
{
    $header = base64UrlEncode(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));

    $payload['iat'] = time();
    $payload['exp'] = time() + JWT_EXPIRY;
    $payloadEncoded = base64UrlEncode(json_encode($payload));

    $signature = base64UrlEncode(
        hash_hmac('sha256', "$header.$payloadEncoded", JWT_SECRET, true)
    );

    return "$header.$payloadEncoded.$signature";
}

function verifyJWT(string $token): ?array
{
    $parts = explode('.', $token);
    if (count($parts) !== 3) return null;

    [$header, $payload, $signature] = $parts;

    $expectedSig = base64UrlEncode(
        hash_hmac('sha256', "$header.$payload", JWT_SECRET, true)
    );

    if (!hash_equals($expectedSig, $signature)) return null;

    $data = json_decode(base64UrlDecode($payload), true);
    if (!$data || ($data['exp'] ?? 0) < time()) return null;

    return $data;
}

function requireAuth(): array
{
    $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (!str_starts_with($authHeader, 'Bearer ')) {
        jsonResponse(['error' => 'Non authentifié'], 401);
    }

    $token = substr($authHeader, 7);
    $payload = verifyJWT($token);
    if (!$payload) {
        jsonResponse(['error' => 'Token invalide ou expiré'], 401);
    }

    return $payload;
}

function requireAdmin(): array
{
    $user = requireAuth();
    $pdo = getDB();
    $stmt = $pdo->prepare(
        'SELECT role FROM ' . table('user_roles') . ' WHERE user_id = ? AND role = ?'
    );
    $stmt->execute([$user['user_id'], 'admin']);

    if (!$stmt->fetch()) {
        jsonResponse(['error' => 'Accès refusé'], 403);
    }

    return $user;
}
