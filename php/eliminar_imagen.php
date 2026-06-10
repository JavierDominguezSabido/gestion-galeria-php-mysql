<?php
header('Content-Type: application/json');
include 'conexion.php';

$id = $_GET['id'] ?? null;

if (!$id) {
    echo json_encode(['success' => false, 'message' => 'Falta el ID de la imagen']);
    exit;
}

try {
    $stmt = $pdo->prepare("DELETE FROM fotografias WHERE id_fotografia = ?");
    $stmt->execute([$id]);
    echo json_encode(['success' => true]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Error en la base de datos']);
}
?>
