<?php
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false]);
    exit;
}

// Honeypot anti-spam : si ce champ est rempli, c'est un bot
if (!empty($_POST['_gotcha'])) {
    http_response_code(200);
    echo json_encode(['ok' => true]); // fausse réponse pour dérouter le bot
    exit;
}

$projet      = htmlspecialchars(trim($_POST['projet']      ?? ''), ENT_QUOTES, 'UTF-8');
$lieu        = htmlspecialchars(trim($_POST['lieu']        ?? ''), ENT_QUOTES, 'UTF-8');
$surface     = htmlspecialchars(trim($_POST['surface']     ?? ''), ENT_QUOTES, 'UTF-8');
$localisation = htmlspecialchars(trim($_POST['localisation'] ?? ''), ENT_QUOTES, 'UTF-8');
$description = htmlspecialchars(trim($_POST['description'] ?? ''), ENT_QUOTES, 'UTF-8');
$prenom      = htmlspecialchars(trim($_POST['prenom']      ?? ''), ENT_QUOTES, 'UTF-8');
$nom         = htmlspecialchars(trim($_POST['nom']         ?? ''), ENT_QUOTES, 'UTF-8');
$tel         = htmlspecialchars(trim($_POST['tel']         ?? ''), ENT_QUOTES, 'UTF-8');
$email       = trim($_POST['email'] ?? '');

// Validation serveur
if (!$prenom || !$nom || !$tel || !$email || !$projet || !$localisation) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Champs requis manquants']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Adresse e-mail invalide']);
    exit;
}

$email = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');

// Corps du mail
$body  = "Nouvelle demande de devis — ak2sbatiments.fr\n";
$body .= str_repeat('=', 48) . "\n\n";
$body .= "PROJET\n";
$body .= "  Type       : $projet\n";
$body .= "  Lieu       : $lieu\n";
if ($surface) {
$body .= "  Surface    : {$surface} m²\n";
}
$body .= "  Localisation : $localisation\n";
if ($description) {
$body .= "\nDESCRIPTION\n  $description\n";
}
$body .= "\nCONTACT\n";
$body .= "  Nom        : $prenom $nom\n";
$body .= "  Téléphone  : $tel\n";
$body .= "  E-mail     : $email\n";

$to      = 'ak2sbatiments@hotmail.com';
$subject = "=?UTF-8?B?" . base64_encode("Devis – $projet – $prenom $nom") . "?=";
$headers  = "From: noreply@ak2sbatiments.fr\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "Content-Transfer-Encoding: 8bit\r\n";

$sent = mail($to, $subject, $body, $headers);

http_response_code($sent ? 200 : 500);
echo json_encode(['ok' => $sent]);
