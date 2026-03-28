<?php
declare(strict_types=1);

require_once __DIR__ . '/../auth.php';

$pdo = getDB();
$t = table('site_content');

match ($method) {
    'GET' => (function () use ($pdo, $t) {
        $stmt = $pdo->query("SELECT id, section_key, title, content, is_active FROM $t");
        jsonResponse($stmt->fetchAll());
    })(),

    'PATCH' => (function () use ($pdo, $t) {
        requireAdmin();
        $input = getJsonInput();
        $sectionKey = $input['section_key'] ?? '';
        if (!$sectionKey) jsonResponse(['error' => 'section_key requis'], 400);

        $fields = [];
        $values = [];
        foreach (['title', 'content'] as $f) {
            if (array_key_exists($f, $input)) {
                $fields[] = "$f = ?";
                $values[] = $input[$f];
            }
        }
        if (array_key_exists('is_active', $input)) {
            $fields[] = "is_active = ?";
            $values[] = $input['is_active'] ? 1 : 0;
        }
        if (empty($fields)) jsonResponse(['error' => 'Aucun champ à mettre à jour'], 400);

        $values[] = $sectionKey;
        $stmt = $pdo->prepare("UPDATE $t SET " . implode(', ', $fields) . " WHERE section_key = ?");
        $stmt->execute($values);
        jsonResponse(['success' => true]);
    })(),

    default => jsonResponse(['error' => 'Méthode non autorisée'], 405),
};
