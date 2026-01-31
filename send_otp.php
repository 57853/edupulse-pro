<?php
require_once 'config.php';

// Set a script timeout to prevent infinite hanging
set_time_limit(30);
header('Content-Type: application/json');

try {
    // Get POST data
    $input = file_get_contents("php://input");
    $data = json_decode($input, true);
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        throw new Exception('Invalid request format.');
    }

    $email = isset($data['email']) ? trim($data['email']) : '';

    if (empty($email)) {
        echo json_encode(['success' => false, 'error' => 'Email address is required.']);
        exit;
    }

    // 1. Check if user exists in the database
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if (!$stmt->fetch()) {
        echo json_encode(['success' => false, 'error' => 'No account found with this email.']);
        exit;
    }

    // 2. Generate a secure 6-digit OTP
    $otp = (string)random_int(100000, 999999);
    $hashed_otp = password_hash($otp, PASSWORD_DEFAULT);
    $expires_at = date("Y-m-d H:i:s", strtotime("+10 minutes"));

    // 3. Update OTP in database
    $pdo->prepare("DELETE FROM password_resets WHERE email = ?")->execute([$email]);
    $stmt = $pdo->prepare("INSERT INTO password_resets (email, otp, expires_at) VALUES (?, ?, ?)");
    $stmt->execute([$email, $hashed_otp, $expires_at]);

    // 4. Send Email via Resend API
    $api_url = 'https://api.resend.com/emails';
    
    $html_content = "
    <div style='font-family: sans-serif; background-color: #0f172a; padding: 40px; color: #f8fafc;'>
        <div style='max-width: 480px; margin: auto; background: #1e293b; padding: 32px; border-radius: 24px; border: 1px solid #334155; text-align: center;'>
            <h1 style='color: #6366f1; font-size: 24px; margin-bottom: 8px;'>Identity Recovery</h1>
            <p style='color: #94a3b8; font-size: 14px;'>Use the security code below to reset your access pin.</p>
            <div style='margin: 32px 0; background: #0f172a; padding: 24px; border-radius: 16px; border: 1px dashed #6366f1;'>
                <span style='font-size: 36px; font-weight: 800; letter-spacing: 10px; color: #ffffff;'>$otp</span>
            </div>
            <p style='color: #64748b; font-size: 11px;'>This code expires in 10 minutes. If you did not request this, ignore this email.</p>
        </div>
    </div>";

    $payload = [
        'from' => RESEND_FROM_NAME . ' <' . RESEND_FROM_EMAIL . '>',
        'to' => [$email],
        'subject' => "Your Verification Code: $otp",
        'html' => $html_content
    ];

    $ch = curl_init($api_url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
    curl_setopt($ch, CURLOPT_TIMEOUT, 15); // 15 second timeout for API call
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: Bearer ' . RESEND_API_KEY,
        'Content-Type: application/json'
    ]);

    $response = curl_exec($ch);
    $http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curl_error = curl_error($ch);
    curl_close($ch);

    if ($curl_error) {
        throw new Exception("Email service timeout: " . $curl_error);
    }

    if ($http_code >= 200 && $http_code < 300) {
        echo json_encode(['success' => true]);
    } else {
        $res_data = json_decode($response, true);
        throw new Exception($res_data['message'] ?? "Email delivery failed (HTTP $http_code). Verify your API Key.");
    }

} catch (Exception $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>