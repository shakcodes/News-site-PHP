<?php
require_once __DIR__ . '/../config/database.php';

function getAllNews() {
    global $conn;

    $sql = "SELECT * FROM news ORDER BY created_at DESC";
    $res = mysqli_query($conn, $sql);

    $data = [];

    while ($row = mysqli_fetch_assoc($res)) {
        $data[] = $row;
    }

    return $data;
}

function getNewsById($id) {
    global $conn;

    $id = intval($id);
    $sql = "SELECT * FROM news WHERE id=$id";
    $res = mysqli_query($conn, $sql);

    return mysqli_fetch_assoc($res);
}

function createNews($title, $content, $image) {
    global $conn;

    $title = mysqli_real_escape_string($conn, $title);
    $content = mysqli_real_escape_string($conn, $content);

    $sql = "INSERT INTO news (title, content, image, author_id)
            VALUES ('$title', '$content', '$image', 1)";

    return mysqli_query($conn, $sql);
}

function updateNews($id, $title, $content, $image) {
    global $conn;

    $id = intval($id);
    $title = mysqli_real_escape_string($conn, $title);
    $content = mysqli_real_escape_string($conn, $content);

    $sql = "UPDATE news
            SET title='$title', content='$content', image='$image'
            WHERE id=$id";

    return mysqli_query($conn, $sql);
}

function deleteNews($id) {
    global $conn;

    $id = intval($id);

    $res = mysqli_query($conn, "SELECT image FROM news WHERE id=$id");

    if (!$res || mysqli_num_rows($res) === 0) {
        return false;
    }

    $row = mysqli_fetch_assoc($res);
    $image = trim($row['image']);

    // Absolute uploads path (hard anchored)
    $uploadDir = realpath($_SERVER['DOCUMENT_ROOT'] . '/News-site/Backend/uploads');

    if ($image && $uploadDir) {

        $filePath = $uploadDir . DIRECTORY_SEPARATOR . $image;

        // DEBUG (remove after testing)
        error_log("Deleting: " . $filePath);

        if (file_exists($filePath)) {
            unlink($filePath);
        }
    }

    return mysqli_query($conn, "DELETE FROM news WHERE id=$id");
}


