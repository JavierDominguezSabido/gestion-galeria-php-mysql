<?php
header('Content-Type: application/json');
include 'conexion.php';

try {
    $id_usuario = $_POST['id_usuario'] ?? $_GET['id_usuario'] ?? null;

    if ($id_usuario) {
        // Solo imágenes del usuario, sin autor porque sabemos que es del mismo usuario
        $stmt = $pdo->prepare("SELECT * FROM fotografias WHERE id_fotografo = :id_usuario");
        $stmt->execute(['id_usuario' => $id_usuario]);
        $imagenes = $stmt->fetchAll(PDO::FETCH_ASSOC);
    } else {
        // Galería general: obtenemos imágenes y datos del usuario para mostrar autor
        $stmt = $pdo->query("
            SELECT f.*, u.instagram AS autor
            FROM fotografias f
            JOIN usuarios u ON f.id_fotografo = u.id_usuario
            WHERE f.estado = 'activa'
        ");
        $imagenes = $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    echo json_encode(['success' => true, 'imagenes' => $imagenes]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Error de base de datos']);
}
?>