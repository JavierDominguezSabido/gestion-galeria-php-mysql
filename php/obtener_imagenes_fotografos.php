<?php
header('Content-Type: application/json');

// Conexión a la base de datos
$host = 'localhost';
$dbname = 'salita_de_estar';
$user = 'root';
$password = '';

try {
    $conn = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Obtener imágenes de fotógrafos desde la tabla "fotografias"
    $stmt = $conn->prepare("
        SELECT f.id_fotografia AS id, f.ruta_archivo AS ruta, u.nombre AS autor
        FROM fotografias f
        JOIN usuarios u ON f.id_fotografo = u.id_usuario
        WHERE u.tipo_usuario = 'fotografo'
        ORDER BY f.id_fotografia DESC
    ");
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Armar JSON
    $imagenes = array_map(function($row) {
        return [
            'id' => $row['id'],
            'ruta' => 'http://localhost/L25_GestionGaleria/' . $row['ruta'],
            'autor' => $row['autor']
        ];
    }, $rows);

    echo json_encode(['success' => true, 'imagenes' => $imagenes]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}