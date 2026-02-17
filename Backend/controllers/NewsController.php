<?php
require_once __DIR__ . '/../models/News.php';
require_once __DIR__ . '/../middleware/auth.php';


function listNews() {
    echo json_encode(getAllNews());
}

function singleNews($id) {
    echo json_encode(getNewsById($id));
}

function addNews() {

    // 🔒 Block non-admins immediately
    $user = checkAdmin(); // must return decoded JWT user or exit

    header("Content-Type: application/json");
    

    if (empty($_POST['title']) || empty($_POST['content'])) {
        echo json_encode(["error" => "Title and content required"]);
        return;
    }

    $title = trim($_POST['title']);
    $content = trim($_POST['content']);

    $imageName = null;

    if (isset($_FILES['image']) && $_FILES['image']['error'] === 0) {

        $allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

        if (!in_array($_FILES['image']['type'], $allowedTypes)) {
            echo json_encode(["error" => "Invalid image type"]);
            return;
        }

        $ext = pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION);
        $imageName = uniqid() . "." . $ext;

        $uploadPath = __DIR__ . '/../uploads/' . $imageName;

        if (!move_uploaded_file($_FILES['image']['tmp_name'], $uploadPath)) {
            echo json_encode(["error" => "Image upload failed"]);
            return;
        }
    }

    if (createNews($title, $content, $imageName)) {
        echo json_encode(["message" => "News added"]);
    } else {
        echo json_encode(["error" => "Database error"]);
    }
}


function editNews($id) {

    checkAdmin();
    header("Content-Type: application/json");

    if (empty($_POST['title']) || empty($_POST['content'])) {
        echo json_encode(["error" => "Title and content required"]);
        return;
    }

    $title = trim($_POST['title']);
    $content = trim($_POST['content']);

    // 🔴 get old image from DB first
    global $conn;
    $res = mysqli_query($conn, "SELECT image FROM news WHERE id=" . intval($id));
    $row = mysqli_fetch_assoc($res);

    if (!$row) {
        echo json_encode(["error" => "News not found"]);
        return;
    }

    $imageName = $row['image']; // keep old image by default

    // if new image uploaded → replace
    if (isset($_FILES['image']) && $_FILES['image']['error'] === 0) {

        $allowed = ['image/jpeg','image/png','image/webp'];
        $mime = mime_content_type($_FILES['image']['tmp_name']);

        if (!in_array($mime, $allowed)) {
            echo json_encode(["error" => "Invalid image"]);
            return;
        }

        $ext = pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION);
        $newImage = uniqid() . "." . $ext;

        $upload = __DIR__ . '/../uploads/' . $newImage;

        if (!move_uploaded_file($_FILES['image']['tmp_name'], $upload)) {
            echo json_encode(["error" => "Upload failed"]);
            return;
        }

        // delete old image
        if (!empty($row['image'])) {
            @unlink(__DIR__ . '/../uploads/' . $row['image']);
        }

        $imageName = $newImage;
    }

    if (updateNews($id, $title, $content, $imageName)) {
        echo json_encode([
            "message" => "Updated",
            "image" => $imageName
        ]);
    } else {
        echo json_encode(["error" => "Database error"]);
    }
}



function removeNews($id) {
    $user = checkAdmin();

    if (deleteNews($id)) {
        echo json_encode(["message" => "Deleted"]);
    } else {
        echo json_encode(["error" => "Failed"]);
    }
}
