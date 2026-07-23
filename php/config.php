<?php
/**
 * PHAREL'S CLUB — Connexion à la base de données
 * -------------------------------------------------------
 * Modifiez ces 4 valeurs selon votre environnement
 * (par défaut, ce sont les réglages standards de XAMPP/WAMP en local).
 */

$DB_HOST = "localhost";
$DB_NAME = "pharels_club";
$DB_USER = "root";
$DB_PASS = "";

try {
    $pdo = new PDO(
        "mysql:host=$DB_HOST;dbname=$DB_NAME;charset=utf8mb4",
        $DB_USER,
        $DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
} catch (PDOException $e) {
    http_response_code(500);
    header("Content-Type: application/json");
    echo json_encode([
        "success" => false,
        "message" => "Connexion à la base de données impossible. Vérifiez config.php et que le service MySQL est démarré."
    ]);
    exit;
}
