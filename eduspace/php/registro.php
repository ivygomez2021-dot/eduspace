<?php
// Server-side registration handler: creates Usuario via SP and Profesor rows
header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/conexiondb.php';

mysqli_set_charset($conexion, 'utf8mb4');
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

function json_response($success, $message, $data = []) {
    echo json_encode(array_merge([
        'success' => $success,
        'message' => $message,
    ], $data), JSON_UNESCAPED_UNICODE);
    exit;
}

try {
    // Read input (JSON or form-encoded fallback)
    $rawInput = file_get_contents('php://input');
    $input = json_decode($rawInput, true);

    if (!is_array($input)) {
        $input = $_POST ?? [];
    }

    $email = isset($input['email']) ? trim($input['email']) : '';
    $nombre = isset($input['name']) ? trim($input['name']) : '';
    $password = isset($input['password']) ? (string)$input['password'] : '';
    $subjectsSlugs = isset($input['subjects']) && is_array($input['subjects']) ? $input['subjects'] : [];
    $subjectNames = isset($input['subjectNames']) && is_array($input['subjectNames']) ? $input['subjectNames'] : [];

    if ($email === '' || $nombre === '' || $password === '') {
        json_response(false, 'Faltan campos requeridos');
    }

    if (count($subjectsSlugs) === 0 && count($subjectNames) === 0) {
        json_response(false, 'Debes seleccionar al menos una materia');
    }

    // Fallback mapping from slug -> display name (must match DB "Materia.NombreMateria")
    $slugToName = [
        'dibujo-tecnico' => 'Dibujo técnico',
        'taller' => 'Taller',
        'programacion-redes' => 'Programación sobre redes',
        'desarrollo-sistemas' => 'Desarrollo de sistemas',
        'administracion-redes' => 'Administración sobre redes',
    ];

    if (empty($subjectNames)) {
        foreach ($subjectsSlugs as $slug) {
            if (isset($slugToName[$slug])) {
                $subjectNames[] = $slugToName[$slug];
            }
        }
    }

    // Begin transaction
    $conexion->begin_transaction();

    // Hash password before storing
    $hashedPassword = password_hash($password, PASSWORD_BCRYPT);

    // Call stored procedure with OUT params
    $stmt = $conexion->prepare('CALL sp_RegistrarUsuario(?, ?, ?, @p_Registrado, @p_Mensaje)');
    $stmt->bind_param('sss', $email, $nombre, $hashedPassword);
    $stmt->execute();
    $stmt->close();

    // Retrieve OUT params
    $outRes = $conexion->query('SELECT @p_Registrado AS Registrado, @p_Mensaje AS Mensaje');
    $outRow = $outRes->fetch_assoc();
    $registrado = !empty($outRow) && (int)$outRow['Registrado'] === 1;
    $mensaje = $outRow['Mensaje'] ?? 'Operación completada';

    if (!$registrado) {
        $conexion->rollback();
        json_response(false, $mensaje ?: 'No se pudo registrar el usuario');
    }

    // Get the new user's IdUsuario
    $stmt = $conexion->prepare('SELECT IdUsuario FROM Usuario WHERE Email = ? LIMIT 1');
    $stmt->bind_param('s', $email);
    $stmt->execute();
    $stmt->bind_result($idUsuario);
    $stmt->fetch();
    $stmt->close();

    if (!$idUsuario) {
        // Should not happen, but guard anyway
        $conexion->rollback();
        json_response(false, 'No se encontró el usuario recién creado');
    }

    // Prepare helpers to resolve materias and insert Profesor entries
    $foundMateriaIds = [];
    $warnings = [];

    // Resolve IdMateria by exact (case-insensitive) name match
    $stmtMateria = $conexion->prepare('SELECT IdMateria FROM Materia WHERE LOWER(NombreMateria) = LOWER(?) LIMIT 1');
    foreach ($subjectNames as $name) {
        $cleanName = trim($name);
        if ($cleanName === '') continue;
        $stmtMateria->bind_param('s', $cleanName);
        $stmtMateria->execute();
        $stmtMateria->bind_result($idMateria);
        if ($stmtMateria->fetch() && $idMateria) {
            $foundMateriaIds[] = (int)$idMateria;
        } else {
            $warnings[] = "Materia no encontrada: {$cleanName}";
        }
        // Reset result state for next iteration
        $stmtMateria->free_result();
    }
    $stmtMateria->close();

    if (empty($foundMateriaIds)) {
        $conexion->rollback();
        json_response(false, 'No se encontraron materias válidas para asignar al profesor', [
            'warnings' => $warnings,
        ]);
    }

    // Insert Profesor rows (ignore duplicates)
    $stmtProfesor = $conexion->prepare('INSERT IGNORE INTO Profesor (IdUsuario, IdMateria) VALUES (?, ?)');
    foreach ($foundMateriaIds as $materiaId) {
        $stmtProfesor->bind_param('ii', $idUsuario, $materiaId);
        $stmtProfesor->execute();
    }
    $stmtProfesor->close();

    $conexion->commit();

    json_response(true, $mensaje ?: 'Usuario Registrado', [
        'userId' => (int)$idUsuario,
        'warnings' => $warnings,
    ]);
} catch (mysqli_sql_exception $e) {
    if ($conexion && $conexion->errno === 0) {
        // noop
    }
    if ($conexion) {
        try { $conexion->rollback(); } catch (Throwable $t) { /* ignore */ }
    }
    json_response(false, 'Error en el registro: ' . $e->getMessage());
} catch (Throwable $e) {
    if ($conexion) {
        try { $conexion->rollback(); } catch (Throwable $t) { /* ignore */ }
    }
    json_response(false, 'Error inesperado: ' . $e->getMessage());
}
?>