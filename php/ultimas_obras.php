<?php
header('Content-Type: application/json');

$host = "localhost";
$db = "salita_de_estar";
$user = "root";
$pass = "";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    echo json_encode(["error" => "Connection failed: " . $conn->connect_error]);
    exit();
}

$sql = "
SELECT f.titulo, f.ruta_archivo, u.instagram AS autor
FROM fotografias f
JOIN usuarios u ON f.id_fotografo = u.id_usuario
WHERE f.estado = 'activa'
ORDER BY f.fecha_subida DESC
LIMIT 10
";

$result = $conn->query($sql);

$obras = [];

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $obras[] = $row;
    }
}

$conn->close();

echo json_encode($obras);
?>
