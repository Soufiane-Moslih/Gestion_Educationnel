-- ============================================
-- SYSTÈME DE GESTION ÉDUCATIONNEL
-- Base de données MySQL
-- Date: Décembre 2025
-- Version: 1.0
-- ============================================

-- Création de la base de données
CREATE DATABASE IF NOT EXISTS gestion_educationnel;
USE gestion_educationnel;

-- ============================================
-- MODULE AUTHENTIFICATION
-- ============================================

-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nom_utilisateur VARCHAR(50) UNIQUE NOT NULL COMMENT 'Nom d utilisateur pour la connexion',
    email VARCHAR(100) UNIQUE NOT NULL COMMENT 'Email de l utilisateur',
    mot_de_passe VARCHAR(255) NOT NULL COMMENT 'Mot de passe hashé (BCrypt)',
    role ENUM('STUDENT', 'TEACHER', 'ADMIN') NOT NULL COMMENT 'Rôle de l utilisateur',
    est_actif BOOLEAN DEFAULT TRUE COMMENT 'Compte actif ou désactivé',
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Date de création du compte',
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Dernière modification'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- DONNÉES DE TEST - MODULE AUTHENTIFICATION
-- ============================================
-- Mot de passe pour tous: password123
-- Hash BCrypt: $2a$10$8.pMp8WL03p0J4Cv94FlyOKpt8OaKB1igdgpceExYMGIHCLfEnY2S

INSERT INTO users (nom_utilisateur, email, mot_de_passe, role, est_actif) VALUES
('admin', 'admin@gestioneducationnel.com', '$2a$10$8.pMp8WL03p0J4Cv94FlyOKpt8OaKB1igdgpceExYMGIHCLfEnY2S', 'ADMIN', true),
('enseignant1', 'enseignant1@gestioneducationnel.com', '$2a$10$8.pMp8WL03p0J4Cv94FlyOKpt8OaKB1igdgpceExYMGIHCLfEnY2S', 'TEACHER', true),
('etudiant1', 'etudiant1@gestioneducationnel.com', '$2a$10$8.pMp8WL03p0J4Cv94FlyOKpt8OaKB1igdgpceExYMGIHCLfEnY2S', 'STUDENT', true);

-- Table des tokens de réinitialisation de mot de passe
CREATE TABLE IF NOT EXISTS password_reset_tokens (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    token VARCHAR(255) NOT NULL UNIQUE,
    user_id BIGINT NOT NULL,
    date_expiration DATETIME NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
