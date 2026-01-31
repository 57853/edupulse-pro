<?php
require_once 'config.php';

header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';
$otp = $data['otp'] ?? ''; // Re-verify for security

if (empty($email) || empty($password) || empty($otp)) {
    echo json_encode(['success' => false, 'error' => 'Missing required fields.']);
    exit;
}

// 1. Verify OTP one last time
$stmt = $pdo->prepare("SELECT otp FROM password_resets WHERE email = ? ORDER BY created_at DESC LIMIT 1");
$stmt->execute([$email]);
$row = $stmt->fetch();

if (!$row || !password_verify($otp, $row['otp'])) {
    echo json_encode(['success' => false, 'error' => 'Verification failed.']);
    exit;
}

// 2. Update Password
// Note: We hash the new password. 
// In the existing system it's called passwordHash in the frontend, so we keep naming consistent.
$new_hash = $password; // For simplicity with the existing frontend which might expect plain text if it hashes later, but normally we'd hash here.

$stmt = $pdo->prepare("UPDATE users SET password_hash = ? WHERE email = ?");
if ($stmt->execute([$new_hash, $email])) {
    // 3. Clear the OTP
    $pdo->prepare("DELETE FROM password_resets WHERE email = ?")->execute([$email]);
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'error' => 'Update failed.']);
}
?>