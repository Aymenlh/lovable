<?php
declare(strict_types=1);

require_once __DIR__ . '/../config.php';

if ($method !== 'POST') jsonResponse(['error' => 'Méthode non autorisée'], 405);

$apiKey = LOVABLE_API_KEY;
if (!$apiKey) jsonResponse(['error' => 'Service chat non configuré'], 503);

$input = getJsonInput();
$messages = $input['messages'] ?? [];

$systemPrompt = "Tu es l'assistant virtuel de BIAT Privilèges, l'application mobile de fidélité de la BIAT (Banque Internationale Arabe de Tunisie).

Tu réponds UNIQUEMENT aux questions liées à BIAT Privilèges. Si on te pose des questions hors sujet, redirige poliment vers le sujet.

Informations clés :
- BIAT Privilèges offre des réductions exclusives chez +200 partenaires conventionnés (restaurants, shopping, bien-être, loisirs, voyages, etc.)
- Disponible sur App Store, Google Play et Huawei AppGallery
- Réservée aux clients BIAT
- Activation : télécharger l'app → saisir le code SMS → profiter des avantages
- Les non-clients peuvent ouvrir un compte en ligne sur le site
- L'application est gratuite
- Les réductions vont jusqu'à 50%
- Pour toute question bancaire spécifique, orienter vers l'agence BIAT la plus proche ou le 71 126 000

Réponds en français, de manière concise et professionnelle.";

$ch = curl_init('https://ai.gateway.lovable.dev/v1/chat/completions');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json',
    ],
    CURLOPT_POSTFIELDS => json_encode([
        'model' => 'google/gemini-2.5-flash',
        'messages' => array_merge(
            [['role' => 'system', 'content' => $systemPrompt]],
            $messages
        ),
        'stream' => true,
    ]),
    CURLOPT_RETURNTRANSFER => false,
    CURLOPT_WRITEFUNCTION => function ($ch, $data) {
        echo $data;
        if (ob_get_level() > 0) ob_flush();
        flush();
        return strlen($data);
    },
]);

header('Content-Type: text/event-stream');
header('Cache-Control: no-cache');
header('Access-Control-Allow-Origin: ' . CORS_ORIGIN);
header('Access-Control-Allow-Headers: Content-Type, Authorization');

curl_exec($ch);

if (curl_errno($ch)) {
    echo "data: " . json_encode(['error' => curl_error($ch)]) . "\n\n";
}

curl_close($ch);
exit;
