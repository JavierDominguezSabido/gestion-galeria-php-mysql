<?php
header('Content-Type: application/json');

$archivo = __DIR__ . '/../uploads/carrusel.json';

if (!file_exists($archivo)) {
    echo json_encode(['success' => true, 'imagenes' => []]);
    exit;
}

$contenido = file_get_contents($archivo);
$seleccion = json_decode($contenido, true);

if ($seleccion === null) {
    echo json_encode(['success' => false, 'message' => 'Error leyendo el archivo de carrusel']);
    exit;
}

echo json_encode(['success' => true, 'imagenes' => $seleccion]);
?>