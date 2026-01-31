<?php
/**
 * EduPulse Pro - Backend Configuration
 * This file handles DB connection and Global Settings
 */

// Database Settings
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'edupulse_db');

/**
 * Resend Email API Settings (Production Grade)
 * Get your API Key from https://resend.com
 * Note: If using the free tier, use 'onboarding@resend.dev' as the sender
 * and ensure you send to your registered Resend account email.
 */
define('RESEND_API_KEY', 're_YOUR_API_KEY_HERE'); 
define('RESEND_FROM_EMAIL', 'onboarding@resend.dev');
define('RESEND_FROM_NAME', 'EduPulse Pro Security');

// Connect to Database
try {
    $pdo = new PDO("mysql:host=" . DB_HOST . ";dbname=" . DB_NAME, DB_USER, DB_PASS);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    die(json_encode(['success' => false, 'error' => "Database connection failed: " . $e->getMessage()]));
}
?>