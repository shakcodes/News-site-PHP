<?php

require_once __DIR__ . '/vendor/autoload.php';

use Firebase\JWT\JWT;

$key = "testkey";

$payload = ["id" => 1];

$jwt = JWT::encode($payload, $key, 'HS256');

echo $jwt;
