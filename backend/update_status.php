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
    
    $id = $data->id;
    $status = $data->status;
    
    $sql="UPDATE tasks SET status=:status WHERE id=:id";
    $stmt=$conn->prepare($sql);
    $stmt->execute([
        "status"=>$status,
        "id"=>$id
    ]);
    
    echo json_encode(["message"=>"Updated"]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}
?>