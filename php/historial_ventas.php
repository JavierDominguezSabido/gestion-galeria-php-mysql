<?php
session_start();
header('Content-Type: application/json');

if (!isset($_SESSION['usuario']['id'])) {
    echo json_encode(['success' => false, 'message' => 'No autenticado']);
    exit;
}

$usuario_id = $_SESSION['usuario']['id'];

$pdo = new PDO('mysql:host=localhost;dbname=salita_de_estar', 'root', '');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// Obtener ventas del usuario logueado
$stmt = $pdo->prepare("SELECT * FROM ventas WHERE id_comprador = ? ORDER BY fecha_venta DESC");
$stmt->execute([$usuario_id]);
$ventas = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Para cada venta, obtener los detalles
foreach ($ventas as &$venta) {
    $stmt2 = $pdo->prepare("SELECT dv.*, f.titulo AS nombre 
        FROM detalle_venta dv 
        JOIN fotografias f ON dv.id_fotografia = f.id_fotografia 
        WHERE dv.id_venta = ?");
    $stmt2->execute([$venta['id_venta']]);
    $venta['detalles'] = $stmt2->fetchAll(PDO::FETCH_ASSOC);
}

echo json_encode(['success' => true, 'ventas' => $ventas]);
?>