<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once __DIR__ . '/../models/User.php';
require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/../config/jwt.php';

use Firebase\JWT\JWT;

function login() {

    global $JWT_SECRET;

    $data = json_decode(file_get_contents("php://input"), true);

    if (!isset($data['email']) || !isset($data['password'])) {
        echo json_encode(["error" => "Email and password required"]);
        return;
    }

    $user = findUserByEmail($data['email']);

    if (!$user || !password_verify($data['password'], $user['password'])) {
        echo json_encode(["error" => "Invalid credentials"]);
        return;
    }

    $payload = [
        "user_id" => $user['id'],
        "role" => $user['role'],
        "iat" => time(),
        "exp" => time() + 3600
    ];

    $jwt = JWT::encode($payload, $JWT_SECRET, 'HS256');

    echo json_encode([
        "message" => "Login success",
        "name"=>$user['name'],
        "token" => $jwt,
        "role" => $user['role']
    ]);
}

// function login(){

//     echo json_encode(["debug"=>"login reached"]);
//     exit;
// }

function registrationController() {
    header("Content-Type: application/json");

    $data = json_decode(file_get_contents("php://input"), true);

    if (
        empty($data["name"]) ||
        empty($data["email"]) ||
        empty($data["password"])
    ) {
        echo json_encode(["error" => "Name, email and password required"]);
        return;
    }
    $user = findUserByEmail($data['email']);
    if ($user) {
    echo json_encode([
        "success" => false,
        "message" => "Email already registered"
    ]);
    return;
}
    $result = registerUser(
        $data["name"],
        $data["email"],
        $data["password"]
    );

    echo json_encode($result);
}
?>
