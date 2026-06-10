<?php
header('Content-Type: application/json');

$conn = new mysqli('localhost', 'root', '', 'salita_de_estar');
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión']);
    exit;
}

$sql = "SELECT id_usuario, nombre, apellido1, apellido2, email, tipo_usuario, estado_cuenta 
        FROM usuarios 
        WHERE tipo_usuario IN ('fotografo', 'comprador') AND estado_cuenta != 'activo'";

$result = $conn->query($sql);
$usuarios = [];

while ($row = $result->fetch_assoc()) {
    $usuarios[] = $row;
}

echo json_encode(['success' => true, 'usuarios' => $usuarios]);
?>