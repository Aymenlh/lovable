<?php
declare(strict_types=1);

require_once __DIR__ . '/../auth.php';

$pdo = getDB();
$t = table('client_requests');

match ($method) {
    'GET' => (function () use ($pdo, $t) {
        requireAdmin();
        $stmt = $pdo->query("SELECT * FROM $t ORDER BY created_at DESC");
        jsonResponse($stmt->fetchAll());
    })(),

    'POST' => (function () use ($pdo, $t) {
        $input = getJsonInput();
        $required = ['nom', 'prenom', 'telephone', 'email'];
        foreach ($required as $field) {
            if (empty(trim($input[$field] ?? ''))) {
                jsonResponse(['error' => "Le champ $field est requis"], 400);
            }
        }

        $id = sprintf('%s-%s-%s-%s-%s',
            bin2hex(random_bytes(4)),
            bin2hex(random_bytes(2)),
            bin2hex(random_bytes(2)),
            bin2hex(random_bytes(2)),
            bin2hex(random_bytes(6))
        );

        $stmt = $pdo->prepare("INSERT INTO $t (id, nom, prenom, telephone, email, profil, gouvernorat, objectif_vous, objectif_souhaite) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([
            $id,
            trim($input['nom']),
            trim($input['prenom']),
            trim($input['telephone']),
            trim($input['email']),
            $input['profil'] ?? null,
            $input['gouvernorat'] ?? null,
            $input['objectif_vous'] ?? null,
            $input['objectif_souhaite'] ?? null,
        ]);

        jsonResponse(['success' => true, 'id' => $id], 201);
    })(),

    'PATCH' => (function () use ($pdo, $t) {
        requireAdmin();
        $input = getJsonInput();
        $id = $input['id'] ?? '';
        if (!$id) jsonResponse(['error' => 'ID requis'], 400);

        $fields = [];
        $values = [];
        foreach (['status', 'notes'] as $f) {
            if (array_key_exists($f, $input)) {
                $fields[] = "$f = ?";
                $values[] = $input[$f];
            }
        }
        if (empty($fields)) jsonResponse(['error' => 'Aucun champ à mettre à jour'], 400);

        $values[] = $id;
        $stmt = $pdo->prepare("UPDATE $t SET " . implode(', ', $fields) . " WHERE id = ?");
        $stmt->execute($values);
        jsonResponse(['success' => true]);
    })(),

    'DELETE' => (function () use ($pdo, $t) {
        requireAdmin();
        $input = getJsonInput();
        $id = $input['id'] ?? '';
        if (!$id) jsonResponse(['error' => 'ID requis'], 400);

        $stmt = $pdo->prepare("DELETE FROM $t WHERE id = ?");
        $stmt->execute([$id]);
        jsonResponse(['success' => true]);
    })(),

    default => jsonResponse(['error' => 'Méthode non autorisée'], 405),
};
