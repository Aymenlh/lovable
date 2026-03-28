<?php
declare(strict_types=1);

/**
 * Migration script - Crée toutes les tables avec préfixe biatpriv_
 * Usage CLI : php migrate.php
 */

require_once __DIR__ . '/config.php';

$pdo = getDB();
$prefix = DB_PREFIX;

$queries = [
    // Table des utilisateurs admin
    "CREATE TABLE IF NOT EXISTS `{$prefix}users` (
        `id` CHAR(36) NOT NULL DEFAULT (UUID()),
        `email` VARCHAR(255) NOT NULL UNIQUE,
        `password_hash` VARCHAR(255) NOT NULL,
        `full_name` VARCHAR(255) DEFAULT NULL,
        `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (`id`),
        INDEX `idx_email` (`email`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

    // Table des rôles
    "CREATE TABLE IF NOT EXISTS `{$prefix}user_roles` (
        `id` CHAR(36) NOT NULL DEFAULT (UUID()),
        `user_id` CHAR(36) NOT NULL,
        `role` ENUM('admin', 'user') NOT NULL,
        PRIMARY KEY (`id`),
        UNIQUE KEY `uniq_user_role` (`user_id`, `role`),
        FOREIGN KEY (`user_id`) REFERENCES `{$prefix}users`(`id`) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

    // Table des demandes clients
    "CREATE TABLE IF NOT EXISTS `{$prefix}client_requests` (
        `id` CHAR(36) NOT NULL DEFAULT (UUID()),
        `nom` VARCHAR(255) NOT NULL,
        `prenom` VARCHAR(255) NOT NULL,
        `telephone` VARCHAR(50) NOT NULL,
        `email` VARCHAR(255) NOT NULL,
        `profil` VARCHAR(255) DEFAULT NULL,
        `gouvernorat` VARCHAR(255) DEFAULT NULL,
        `objectif_vous` TEXT DEFAULT NULL,
        `objectif_souhaite` TEXT DEFAULT NULL,
        `status` VARCHAR(50) NOT NULL DEFAULT 'nouveau',
        `notes` TEXT DEFAULT NULL,
        `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (`id`),
        INDEX `idx_status` (`status`),
        INDEX `idx_created` (`created_at`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

    // Table du contenu du site
    "CREATE TABLE IF NOT EXISTS `{$prefix}site_content` (
        `id` CHAR(36) NOT NULL DEFAULT (UUID()),
        `section_key` VARCHAR(100) NOT NULL UNIQUE,
        `title` TEXT DEFAULT NULL,
        `content` TEXT DEFAULT NULL,
        `is_active` TINYINT(1) NOT NULL DEFAULT 1,
        `metadata` JSON DEFAULT NULL,
        `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        `updated_by` CHAR(36) DEFAULT NULL,
        PRIMARY KEY (`id`),
        INDEX `idx_section_key` (`section_key`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

    // Données initiales site_content
    "INSERT IGNORE INTO `{$prefix}site_content` (`section_key`, `title`, `is_active`) VALUES
        ('hero', 'Bannière principale', 1),
        ('privileges', 'Vos privilèges au quotidien', 1),
        ('how_it_works', 'Comment ça marche', 1),
        ('video', 'Vidéo promotionnelle', 1),
        ('advantages', 'Pourquoi BIAT Privilege', 1),
        ('non_client_cta', 'Devenir client BIAT', 1),
        ('faq', 'Questions fréquentes', 1),
        ('footer', 'Pied de page', 1)",
];

echo "=== Migration BIAT Privilèges ===\n";
echo "Préfixe : {$prefix}\n\n";

foreach ($queries as $i => $sql) {
    try {
        $pdo->exec($sql);
        echo "✓ Requête " . ($i + 1) . " exécutée\n";
    } catch (PDOException $e) {
        echo "✗ Erreur requête " . ($i + 1) . " : " . $e->getMessage() . "\n";
    }
}

echo "\n=== Migration terminée ===\n";
