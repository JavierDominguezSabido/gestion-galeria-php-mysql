<?php
header('Content-Type: application/json');

$data = json_decode(file_get_contents('php://input'), true);
$id = $data['id_usuario'];

$conn = new mysqli('localhost', 'root', '', 'salita_de_estar');
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión']);
    exit;
}

// Verifica si el usuario existe y es fotógrafo
$sql = "SELECT tipo_usuario FROM usuarios WHERE id_usuario = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode(['success' => false, 'message' => 'Usuario no encontrado']);
    exit;
}

$row = $result->fetch_assoc();
if ($row['tipo_usuario'] !== 'fotografo') {
    echo json_encode(['success' => false, 'message' => 'Solo los fotógrafos necesitan validación']);
    exit;
}

// Validar (activar) la cuenta
$sql = "UPDATE usuarios SET estado_cuenta = 'activo' WHERE id_usuario = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $id);
$success = $stmt->execute();

if ($success) {
    echo json_encode(['success' => true, 'message' => 'Usuario fotógrafo validado exitosamente']);
} else {
    echo json_encode(['success' => false, 'message' => 'Error al validar usuario']);
}
?>
