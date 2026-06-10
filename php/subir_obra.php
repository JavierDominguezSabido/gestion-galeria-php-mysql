<?php
session_start();
header('Content-Type: application/json');

// Verifica que el usuario esté logueado y sea fotógrafo
if (!isset($_SESSION['usuario']) || $_SESSION['usuario']['tipo_usuario'] !== 'fotografo') {
    echo json_encode(['success' => false, 'message' => 'Acceso no autorizado.']);
    exit;
}

// Verifica que se haya enviado el formulario con imagen
if ($_SERVER["REQUEST_METHOD"] !== "POST" || !isset($_FILES["imagen"])) {
    echo json_encode(['success' => false, 'message' => 'Solicitud inválida.']);
    exit;
}

// Conectar a la base de datos
$conexion = new mysqli("localhost", "root", "", "salita_de_estar");
if ($conexion->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión con la base de datos.']);
    exit;
}

// Recoge datos
$titulo = $_POST['titulo'] ?? '';
$precio = $_POST['precio'] ?? '';
$stock = $_POST['stock'] ?? '';
$id_usuario = $_SESSION['usuario']['id'];

// Guardar imagen en la carpeta
$directorioDestino = "../imagenes/";
$nombreArchivo = uniqid() . "_" . basename($_FILES["imagen"]["name"]);
$rutaCompleta = $directorioDestino . $nombreArchivo;

if (move_uploaded_file($_FILES["imagen"]["tmp_name"], $rutaCompleta)) {
    $formato = pathinfo($nombreArchivo, PATHINFO_EXTENSION);
    $tamanio = $_FILES["imagen"]["size"];
    list($ancho, $alto) = getimagesize($rutaCompleta);
    $resolucion = "{$ancho}x{$alto}";
    $rutaBD = "imagenes/" . $nombreArchivo;

    // Insertar en la base de datos
    $stmt = $conexion->prepare("INSERT INTO fotografias 
        (id_fotografo, titulo, precio_base, resolucion, formato, ruta_archivo, tamanio_archivo, numero_ventas, estado) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'activa')");

    $stmt->bind_param("ssdsssii", 
        $id_usuario, $titulo, $precio, $resolucion, $formato, $rutaBD, $tamanio, $stock);

    if ($stmt->execute()) {
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error al guardar en la base de datos.']);
    }

    $stmt->close();
} else {
    echo json_encode(['success' => false, 'message' => 'No se pudo mover el archivo.']);
}

$conexion->close();
?>