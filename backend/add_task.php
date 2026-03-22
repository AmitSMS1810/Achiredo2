<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    exit(0);
}

try {
    include "db.php";
    
    $data = json_decode(file_get_contents("php://input"));
    
    if(empty($data->task_name)){
        echo json_encode(["error"=>"Task required"]);
        exit;
    }
    
    $sql = "INSERT INTO tasks (task_name) VALUES (:task)";
    $stmt = $conn->prepare($sql);
    $stmt->execute(["task"=>$data->task_name]);
    
    echo json_encode(["message"=>"Task Added"]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}
?>