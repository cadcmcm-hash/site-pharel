-- =========================================================
-- PHAREL'S CLUB — Base de données
-- Compatible MySQL / MariaDB (ex: via phpMyAdmin sous XAMPP/WAMP)
-- =========================================================

CREATE DATABASE IF NOT EXISTS pharels_club
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE pharels_club;

-- ---------------------------------------------------------
-- Table : messages
-- Contient les messages envoyés depuis le formulaire de contact
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL,
  sujet VARCHAR(180) NOT NULL,
  message TEXT NOT NULL,
  date_envoi DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------
-- Table : joueurs
-- Effectif de l'équipe (pour une future page dynamique)
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS joueurs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  numero INT NOT NULL,
  nom VARCHAR(120) NOT NULL,
  poste VARCHAR(80) NOT NULL,
  photo_url VARCHAR(255)
);

INSERT INTO joueurs (numero, nom, poste, photo_url) VALUES
  (9,  'Pharel Ndongo', 'Attaquant',        'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=500&q=80'),
  (10, 'Junior Mbarga',  'Milieu offensif',  'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=500&q=80'),
  (4,  'Steve Etoundi',  'Défenseur central','https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?auto=format&fit=crop&w=500&q=80'),
  (1,  'Hervé Nkoulou',  'Gardien',          'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=500&q=80');

-- ---------------------------------------------------------
-- Table : matchs
-- Calendrier des rencontres (pour une future page dynamique)
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS matchs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  adversaire VARCHAR(150) NOT NULL,
  date_match DATE NOT NULL,
  heure_match TIME NOT NULL,
  lieu VARCHAR(150) NOT NULL,
  domicile BOOLEAN DEFAULT TRUE
);

INSERT INTO matchs (adversaire, date_match, heure_match, lieu, domicile) VALUES
  ('AS Bonamoussadi',    '2026-08-14', '16:00:00', 'Stade Municipal',            TRUE),
  ('FC Deïdo',            '2026-08-21', '15:30:00', 'Complexe Sportif de Deïdo',  FALSE),
  ('Étoile de Bépanda',   '2026-09-04', '17:00:00', 'Stade Municipal',            TRUE);
