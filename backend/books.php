<?php
require "db.php";

$method = $_SERVER["REQUEST_METHOD"];

switch ($method) {
  case "GET":
    $res = $conn->query("SELECT * FROM books ORDER BY id DESC");
    $books = [];
    while ($row = $res->fetch_assoc()) {
      $row["favorite"] = (bool) $row["favorite"];
      $books[] = $row;
    }
    echo json_encode($books);
    break;

  case "POST":
    $data = json_decode(file_get_contents("php://input"), true);
    if (!$data) {
      echo json_encode(["error" => "Invalid JSON"]);
      exit;
    }

    $stmt = $conn->prepare("INSERT INTO books (title, author, cover, coverName, rating, notes, tags, status, favorite)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param(
      "ssssisssi",
      $data["title"],
      $data["author"],
      $data["cover"],
      $data["coverName"],
      $data["rating"],
      $data["notes"],
      $data["tags"],
      $data["status"],
      $data["favorite"]
    );
    $stmt->execute();

    echo json_encode(["id" => $conn->insert_id]);
    break;

  case "PUT":
    $id = $_GET["id"] ?? 0;
    $data = json_decode(file_get_contents("php://input"), true);

    $stmt = $conn->prepare("UPDATE books
                            SET title=?, author=?, cover=?, coverName=?, rating=?, notes=?, tags=?, status=?, favorite=?
                            WHERE id=?");
    $stmt->bind_param(
      "ssssisssii",
      $data["title"],
      $data["author"],
      $data["cover"],
      $data["coverName"],
      $data["rating"],
      $data["notes"],
      $data["tags"],
      $data["status"],
      $data["favorite"],
      $id
    );
    $stmt->execute();

    echo json_encode(["updated" => $stmt->affected_rows]);
    break;

  case "DELETE":
    $id = $_GET["id"] ?? 0;
    $conn->query("DELETE FROM books WHERE id=$id");
    echo json_encode(["deleted" => $conn->affected_rows]);
    break;

  default:
    echo json_encode(["error" => "Unsupported method"]);
}
?>
