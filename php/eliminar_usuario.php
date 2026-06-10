<?php
header('Content-Type: application/json');

ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/errores.log');
error_reporting(E_ALL);

$host = 'localhost';
$user = 'root';
$password = ''; 
$dbname = 'salita_de_estar';

$conn = new mysqli($host, $user, $password, $dbname);

if ($conn->connect_error) {
  echo json_encode(['success' => false, 'message' => 'Error de conexión: ' . $conn->connect_error]);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $input = file_get_contents("php://input");
  $data = json_decode($input, true);

if (json_last_error() !== JSON_ERROR_NONE) {
  echo json_encode(['success' => false, 'message' => 'JSON mal formado en la solicitud.']);
  exit;
}

  $id = $data['id'] ?? null;

  if (!$id) {
    echo json_encode(['success' => false, 'message' => 'ID no proporcionado.']);
    exit;
  }

  // 1. Buscar rutas de archivos asociados al usuario
  $stmtSelect = $conn->prepare("SELECT ruta_archivo FROM fotografias WHERE id_fotografo = ?");
  $stmtSelect->bind_param("i", $id);
  $stmtSelect->execute();
  $result = $stmtSelect->get_result();

  $rutas_usuario = [];

  while ($row = $result->fetch_assoc()) {
    $ruta = $row['ruta_archivo'];
    if (file_exists($ruta)) {
        unlink($ruta); // Elimina el archivo físico
    }
    $rutas_usuario[] = basename($ruta); // Para filtrar carrusel.json
  }
  $stmtSelect->close();

// Ruta al archivo carrusel.json
$carruselPath = __DIR__ . '/../uploads/carrusel.json';

if (file_exists($carruselPath)) {
    $contenido = file_get_contents($carruselPath);
    $imagenesCarrusel = json_decode($contenido, true);

    if (is_array($imagenesCarrusel)) {
        // Elimina imágenes que coincidan por nombre
        $imagenesFiltradas = array_filter($imagenesCarrusel, function ($img) use ($rutas_usuario) {
    return !in_array(basename($img['ruta']), $rutas_usuario);
});

        // Reescribe el archivo
        file_put_contents($carruselPath, json_encode(array_values($imagenesFiltradas), JSON_PRETTY_PRINT));
    }
}
 
  // 2. Eliminar registros en tabla 'fotos'
  $stmtFotos = $conn->prepare("DELETE FROM fotografias WHERE id_fotografo = ?");
  $stmtFotos->bind_param("i", $id);
  $stmtFotos->execute();
  $stmtFotos->close();

  // 3. Eliminar usuario
  $stmtUsuario = $conn->prepare("DELETE FROM usuarios WHERE id_usuario = ?");
  $stmtUsuario->bind_param("i", $id);

  if ($stmtUsuario->execute()) {
    echo json_encode(['success' => true, 'message' => 'Usuario eliminado correctamente.']);
} else {
    echo json_encode(['success' => false, 'message' => 'Error al eliminar usuario: ' . $stmtUsuario->error]);
}
exit; 
}

  $stmtUsuario->close();

$conn->close();

if (!headers_sent()) {
  echo json_encode(['success' => false, 'message' => 'Finalizó sin respuesta JSON explícita.']);
}

?>