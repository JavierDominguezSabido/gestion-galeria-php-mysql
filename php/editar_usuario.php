<?php
header('Content-Type: application/json');

// Conexión directa a la base de datos
$host = 'localhost';
$user = 'root';
$password = ''; 
$dbname = 'salita_de_estar';

$conn = new mysqli($host, $user, $password, $dbname);

// Verifica conexión
if ($conn->connect_error) {
  echo json_encode(['success' => false, 'message' => 'Error de conexión: ' . $conn->connect_error]);
  exit;
}

// Leer y procesar datos enviados
$data = json_decode(file_get_contents("php://input"), true);

$id = $data['id_usuario'] ?? null;
$tipo = $data['tipo_usuario'] ?? null;

if (!$id || !$tipo) {
  echo json_encode(['success' => false, 'message' => 'Datos incompletos.']);
  exit;
}

$stmt = $conn->prepare("UPDATE usuarios SET tipo_usuario = ? WHERE id_usuario = ?");
$stmt->bind_param("si", $tipo, $id);

if ($stmt->execute()) {
  echo json_encode(['success' => true, 'message' => 'Usuario actualizado correctamente.']);
} else {
  echo json_encode(['success' => false, 'message' => 'Error al actualizar usuario.']);
}

$stmt->close();
$conn->close();
?>
