-- =============================================
-- BIAT Privilèges - Schéma MySQL
-- Préfixe : biatpriv_
-- Compatible MySQL 5.7+ / MariaDB 10.3+
-- =============================================

SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

-- Table des utilisateurs admin
CREATE TABLE IF NOT EXISTS `biatpriv_users` (
    `id` CHAR(36) NOT NULL,
    `email` VARCHAR(255) NOT NULL UNIQUE,
    `password_hash` VARCHAR(255) NOT NULL,
    `full_name` VARCHAR(255) DEFAULT NULL,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des rôles
CREATE TABLE IF NOT EXISTS `biatpriv_user_roles` (
    `id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `role` ENUM('admin', 'user') NOT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uniq_user_role` (`user_id`, `role`),
    FOREIGN KEY (`user_id`) REFERENCES `biatpriv_users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des demandes clients
CREATE TABLE IF NOT EXISTS `biatpriv_client_requests` (
    `id` CHAR(36) NOT NULL,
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table du contenu du site
CREATE TABLE IF NOT EXISTS `biatpriv_site_content` (
    `id` CHAR(36) NOT NULL,
    `section_key` VARCHAR(100) NOT NULL UNIQUE,
    `title` TEXT DEFAULT NULL,
    `content` TEXT DEFAULT NULL,
    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
    `metadata` JSON DEFAULT NULL,
    `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `updated_by` CHAR(36) DEFAULT NULL,
    PRIMARY KEY (`id`),
    INDEX `idx_section_key` (`section_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Données initiales site_content
INSERT IGNORE INTO `biatpriv_site_content` (`id`, `section_key`, `title`, `is_active`) VALUES
    (UUID(), 'hero', 'Bannière principale', 1),
    (UUID(), 'privileges', 'Vos privilèges au quotidien', 1),
    (UUID(), 'how_it_works', 'Comment ça marche', 1),
    (UUID(), 'video', 'Vidéo promotionnelle', 1),
    (UUID(), 'advantages', 'Pourquoi BIAT Privilege', 1),
    (UUID(), 'non_client_cta', 'Devenir client BIAT', 1),
    (UUID(), 'faq', 'Questions fréquentes', 1),
    (UUID(), 'footer', 'Pied de page', 1);
