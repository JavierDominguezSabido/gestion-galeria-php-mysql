<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

try {
    $host = 'localhost';
    $db   = 'salita_de_estar';
    $user = 'root';
    $pass = '';
    $charset = 'utf8mb4';

    $dsn = "mysql:host=$host;dbname=$db;charset=$charset";
    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ];

    $pdo = new PDO($dsn, $user, $pass, $options);

    // Obtener usuarios tipo 'fotografo' o 'comprador'
    $stmt = $pdo->prepare("SELECT id_usuario, nombre, apellido1, apellido2, email, tipo_usuario FROM usuarios WHERE tipo_usuario IN ('fotografo', 'comprador')");
    $stmt->execute();
    $usuarios = $stmt->fetchAll();

    echo json_encode(['success' => true, 'usuarios' => $usuarios]);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Error de conexión: ' . $e->getMessage()]);
}
?>
