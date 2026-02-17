<?php

require_once __DIR__ . '/../controllers/AuthController.php';
require_once __DIR__ . '/../controllers/NewsController.php';
require_once __DIR__ . '/../middleware/auth.php';

$method = $_SERVER['REQUEST_METHOD'];

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$segments = explode("/", trim($path, "/"));

$route = end($segments);
$id = $segments[count($segments) - 1] ?? null;
$baseRoute = $segments[count($segments) - 2] ?? null;

if ($route === "login" && $method === "POST") {

    login();

} elseif ($route === "register" && $method === "POST") {

    registrationController();

} elseif ($route === "all-news" && $method === "GET") {

    listNews();

} elseif ($route === "admin-news" && $method === "POST") {

    addNews();

} elseif ($baseRoute === "admin-news" && $method === "POST" && is_numeric($id)) {

    editNews($id);

} elseif ($baseRoute === "admin-news" && $method === "DELETE" && is_numeric($id)) {

    removeNews($id);

} else {

    echo json_encode([
        "error" => "route not found",
        "debug" => $segments
    ]);
}

/*
Example routes:

POST   /backend/register
POST   /backend/login
GET    /backend/news
GET    /backend/news/1
POST   /backend/admin/news
PUT    /backend/admin/news/1
DELETE /backend/admin/news/1
*/

// if ($uri[2] === "login" && $method === "POST") {
//     login();
// }elseif($uri[3]==="registr" && $method === "POST"){
//     registrationController();
// }
// else {
//     echo json_encode(["error"=>"route not found"]);
// }

// elseif ($uri[1] === "news" && $method === "GET" && !isset($uri[2])) {
//     listNews();
// }

// elseif ($uri[1] === "news" && isset($uri[2])) {
//     singleNews($uri[2]);
// }

// elseif ($uri[1] === "admin" && $uri[2] === "news") {

//     checkAdmin();

//     if ($method === "POST") addNews();
//     elseif ($method === "PUT") editNews($uri[3]);
//     elseif ($method === "DELETE") removeNews($uri[3]);
// }

// else {
//     echo json_encode(["error" => "Route not found"]);
// }
