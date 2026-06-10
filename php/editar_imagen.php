<?php
header('Content-Type: application/json');
include 'conexion.php';

$data = json_decode(file_get_contents("php://input"), true);

$id = $data['id_fotografia'] ?? null;
$titulo = $data['titulo'] ?? null;
$descripcion = $data['descripcion'] ?? '';
$precio_base = $data['precio_base'] ?? null;

if (!$id || !$titulo || !$precio_base) {
    echo json_encode(['success' => false, 'message' => 'Faltan datos obligatorios']);
    exit;
}

try {
    $stmt = $pdo->prepare("UPDATE fotografias SET titulo = ?, descripcion = ?, precio_base = ? WHERE id_fotografia = ?");
    $stmt->execute([$titulo, $descripcion, $precio_base, $id]);
    echo json_encode(['success' => true]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Error en la base de datos']);
}
?>
