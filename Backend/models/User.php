<?php

require_once __DIR__ . '/../config/database.php';

function findUserByEmail($email){
    global $conn;

    $email = mysqli_real_escape_string($conn,$email);

    $sql = "SELECT * FROM users WHERE email='$email'";
    $res = mysqli_query($conn,$sql);

    return mysqli_fetch_assoc($res);
}

function registerUser($name, $email, $password) {
    global $conn;
    // hash password
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $conn->prepare(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)"
    );

    if (!$stmt) {
        return ["error" => "Database prepare failed"];
    }

    $stmt->bind_param("sss", $name, $email, $hashedPassword);

    if ($stmt->execute()) {
        return ["success" => "User registered successfully"];
    } else {
        return ["error" => "Registration failed"];
    }
}
?>