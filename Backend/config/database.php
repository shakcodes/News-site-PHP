<?php

$conn = mysqli_connect("localhost","root","","newses",3308);

if(!$conn){
    die("DB connection failed");
}


header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: *");

?>