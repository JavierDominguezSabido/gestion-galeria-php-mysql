<?php
header('Content-Type: application/json');

// Sólo permitir método POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
    exit;
}

// Recibir JSON enviado
$input = file_get_contents('php://input');
$seleccion = json_decode($input, true);

if (!is_array($seleccion) || count($seleccion) === 0) {
    echo json_encode(['success' => false, 'message' => 'Selección inválida']);
    exit;
}

// Validar máximo 3 imágenes
if (count($seleccion) > 3) {
    echo json_encode(['success' => false, 'message' => 'No puedes seleccionar más de 3 imágenes']);
    exit;
}

// Guardar selección en archivo JSON
$archivo = __DIR__ . '/../uploads/carrusel.json';

if (file_put_contents($archivo, json_encode($seleccion, JSON_PRETTY_PRINT))) {
    echo json_encode(['success' => true, 'message' => 'Carrusel guardado correctamente']);
} else {
    echo json_encode(['success' => false, 'message' => 'Error guardando el carrusel']);
}
?>