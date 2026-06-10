<?php
header('Content-Type: application/json');
include 'conexion.php';

$id_fotografia = $_GET['id_fotografia'] ?? null;

if (!$id_fotografia) {
    echo json_encode(['success' => false, 'message' => 'Falta el ID de la imagen']);
    exit;
}

try {
    $stmt = $pdo->prepare("
        SELECT f.*, CONCAT(u.nombre, ' ', u.apellido1) AS autor
        FROM fotografias f
        JOIN usuarios u ON f.id_fotografo = u.id_usuario
        WHERE f.id_fotografia = ?
    ");
    $stmt->execute([$id_fotografia]);
    $imagen = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($imagen) {
        echo json_encode(['success' => true, 'imagen' => $imagen]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Imagen no encontrada']);
    }
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Error de base de datos']);
}
?>

