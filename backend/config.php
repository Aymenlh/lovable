<?php
declare(strict_types=1);

/**
 * Configuration BIAT Privilèges - Backend PHP
 * Compatible PHP 8.1+ / MySQL / OVH mutualisé
 */

// --- Base de données ---
define('DB_HOST', 'localhost');          // Serveur MySQL OVH
define('DB_NAME', 'votre_base');        // Nom de la base de données
define('DB_USER', 'votre_user');        // Utilisateur MySQL
define('DB_PASS', 'votre_mot_de_passe'); // Mot de passe MySQL
define('DB_CHARSET', 'utf8mb4');
define('DB_PREFIX', 'biatpriv_');       // Préfixe des tables

// --- Sécurité ---
define('JWT_SECRET', 'CHANGEZ_MOI_PAR_UNE_CLE_SECRETE_LONGUE_ET_ALEATOIRE');
define('JWT_EXPIRY', 3600 * 8); // 8 heures

// --- CORS ---
define('CORS_ORIGIN', '*'); // En production, mettre le domaine exact

// --- Chat IA (optionnel) ---
define('LOVABLE_API_KEY', ''); // Clé API pour le chatbot IA

// --- Connexion PDO ---
function getDB(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $dsn = sprintf('mysql:host=%s;dbname=%s;charset=%s', DB_HOST, DB_NAME, DB_CHARSET);
        $pdo = new PDO($dsn, DB_USER, DB_PASS, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
    }
    return $pdo;
}

// --- Helpers ---
function jsonResponse(mixed $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function corsHeaders(): void
{
    header('Access-Control-Allow-Origin: ' . CORS_ORIGIN);
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

function getJsonInput(): array
{
    $raw = file_get_contents('php://input');
    return $raw ? json_decode($raw, true, 512, JSON_THROW_ON_ERROR) : [];
}

function table(string $name): string
{
    return DB_PREFIX . $name;
}
