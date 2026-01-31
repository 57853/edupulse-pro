<?php
require_once 'config.php';

header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);
$email = $data['email'] ?? '';
$otp = $data['otp'] ?? '';

if (empty($email) || empty($otp)) {
    echo json_encode(['success' => false, 'error' => 'Email and OTP are required.']);
    exit;
}

$stmt = $pdo->prepare("SELECT otp, expires_at FROM password_resets WHERE email = ? ORDER BY created_at DESC LIMIT 1");
$stmt->execute([$email]);
$row = $stmt->fetch();

if (!$row) {
    echo json_encode(['success' => false, 'error' => 'No OTP found for this email.']);
    exit;
}

if (new DateTime() > new DateTime($row['expires_at'])) {
    echo json_encode(['success' => false, 'error' => 'OTP has expired.']);
    exit;
}

if (password_verify($otp, $row['otp'])) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'error' => 'Invalid OTP code.']);
}
?>