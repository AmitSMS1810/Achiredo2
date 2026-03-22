<?php
$host = "localhost";
$dbname = "taskdb";
$user = "postgres";
$password = "password";

$conn = new PDO(
    "pgsql:host=$host;dbname=$dbname",
    $user,
    $password
);

$conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
?>