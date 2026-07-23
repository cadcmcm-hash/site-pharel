<?php
/**
 * PHAREL'S CLUB — Traitement du formulaire de contact
 * -------------------------------------------------------
 * Reçoit les données du formulaire (js/script.js les envoie en AJAX),
 * les valide, puis les enregistre dans la table `messages`
 * de la base de données (voir database/pharels_club.sql).
 */

header("Content-Type: application/json");
require_once "config.php";

// On n'accepte que les requêtes envoyées en POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode(["success" => false, "message" => "Méthode non autorisée."]);
    exit;
}

// Récupération et nettoyage des champs envoyés par le formulaire
$nom     = trim($_POST["nom"] ?? "");
$email   = trim($_POST["email"] ?? "");
$sujet   = trim($_POST["sujet"] ?? "");
$message = trim($_POST["message"] ?? "");

// Validation simple côté serveur (ne jamais faire confiance au navigateur)
if ($nom === "" || $email === "" || $sujet === "" || $message === "") {
    echo json_encode(["success" => false, "message" => "Merci de remplir tous les champs."]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(["success" => false, "message" => "L'adresse email n'est pas valide."]);
    exit;
}

try {
    $stmt = $pdo->prepare(
        "INSERT INTO messages (nom, email, sujet, message) VALUES (:nom, :email, :sujet, :message)"
    );
    $stmt->execute([
        ":nom"     => $nom,
        ":email"   => $email,
        ":sujet"   => $sujet,
        ":message" => $message,
    ]);

    echo json_encode(["success" => true, "message" => "Message envoyé avec succès."]);
} catch (PDOException $e) {
    echo json_encode(["success" => false, "message" => "Erreur lors de l'enregistrement du message."]);
}
