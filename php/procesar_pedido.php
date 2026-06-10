<?php
session_start();
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost');
header('Access-Control-Allow-Credentials: true');
error_log(print_r($_SESSION, true));

// Verifica que el usuario esté autenticado
if (!isset($_SESSION['usuario']) || !isset($_SESSION['usuario']['id'])) {
    echo json_encode(['success' => false, 'message' => 'No autenticado']);
    exit;
}

$usuario_id = $_SESSION['usuario']['id'];
$data = json_decode(file_get_contents('php://input'), true);
error_log('Datos recibidos: ' . print_r($data, true));
if (!$data || !is_array($data)) {
    echo json_encode(['success' => false, 'message' => 'Datos de pedido no válidos']);
    exit;
}

try {
    $pdo = new PDO('mysql:host=localhost;dbname=salita_de_estar', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Insertar venta
    $stmt = $pdo->prepare("INSERT INTO ventas (id_venta, id_comprador, fecha_venta, precio_total, estado_venta) VALUES (UUID(), ?, NOW(), ?, 'completada')");
    $total = 0;
    foreach ($data as $item) {
        $total += $item['price'] * $item['qty'];
    }
    $stmt->execute([$usuario_id, $total]);
    // $id_venta = $pdo->lastInsertId(); // No usar si UUID

    // Si usas UUID como id_venta:
    $id_venta = $pdo->query("SELECT id_venta FROM ventas WHERE id_comprador = '$usuario_id' ORDER BY fecha_venta DESC LIMIT 1")->fetchColumn();

    // Insertar detalles
    $stmtDetalle = $pdo->prepare("INSERT INTO detalle_venta (id_venta, id_fotografia, id_licencia, precio_unitario, cantidad) VALUES (?, ?, ?, ?, ?)");
    foreach ($data as $item) {
        error_log('Insertando detalle: ' . print_r($item, true));
        $stmtDetalle->execute([
            $id_venta,
            $item['id'],
            $item['license'],
            $item['price'],
            $item['qty']
        ]);
    }

    echo json_encode(['success' => true, 'message' => 'Pedido guardado correctamente']);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>