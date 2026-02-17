<?php

require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/../config/jwt.php';

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

function checkAdmin() {

    global $JWT_SECRET;

    $headers = getallheaders();

    if (!isset($headers['Authorization'])) {
        echo json_encode(["error" => "No token provided"]);
        exit;
    }

    $token = str_replace("Bearer ", "", $headers['Authorization']);

    try {

        $decoded = JWT::decode($token, new Key($JWT_SECRET, 'HS256'));

        if ($decoded->role !== 'admin') {
            echo json_encode(["error" => "Admin only"]);
            exit;
        }

    } catch (Exception $e) {
        echo json_encode(["error" => "Invalid token"]);
        exit;
    }
}
