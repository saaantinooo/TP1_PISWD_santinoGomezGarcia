<?php
/**
 * ===== BACKEND PHP - TRABAJO DE DIAGNÓSTICO =====
 * TP1 - Diseño e Implementación de Sitios Web Dinámicos
 * EEST N.º 1 "Eduardo Ader" - 7° Año
 *
 * Este archivo demuestra:
 * 1. Conexión a base de datos MySQL
 * 2. Inserción de registros
 * 3. Recuperación de datos
 * 4. API REST básica
 */

// Configuración de headers para API REST
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type");

// ===== CONFIGURACIÓN DE BASE DE DATOS =====
$host = "localhost";
$usuario = "root";
$password = "";
$base_datos = "diagnostico";

// ===== CONEXIÓN A MYSQL =====
function conectarDB() {
    global $host, $usuario, $password, $base_datos;
    
    try {
        $conexion = new PDO(
            "mysql:host=$host;dbname=$base_datos;charset=utf8mb4",
            $usuario,
            $password,
            [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
        );
        return $conexion;
    } catch (PDOException $e) {
        // Si no hay base de datos, usar array en memoria
        return null;
    }
}

// ===== BASE DE DATOS EN MEMORIA (Fallback) =====
session_start();
if (!isset($_SESSION['usuarios'])) {
    $_SESSION['usuarios'] = [
        ["id" => 1, "nombre" => "María García", "email" => "maria@email.com", "rol" => "Estudiante"],
        ["id" => 2, "nombre" => "Juan Pérez", "email" => "juan@email.com", "rol" => "Estudiante"],
        ["id" => 3, "nombre" => "Ana López", "email" => "ana@email.com", "rol" => "Docente"]
    ];
    $_SESSION['nextId'] = 4;
}

// ===== MANEJO DE RUTAS =====
$metodo = $_SERVER['REQUEST_METHOD'];
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Simular enrutamiento básico
switch ($metodo) {
    case 'GET':
        obtenerUsuarios();
        break;
        
    case 'POST':
        crearUsuario();
        break;
        
    case 'PUT':
        actualizarUsuario();
        break;
        
    case 'DELETE':
        eliminarUsuario();
        break;
        
    default:
        responder(405, "Método no permitido");
}

// ===== FUNCIONES DE LA API =====

/**
 * GET - Obtener todos los usuarios
 */
function obtenerUsuarios() {
    $db = conectarDB();
    
    if ($db) {
        // Usar MySQL
        $stmt = $db->query("SELECT * FROM usuarios ORDER BY id");
        $usuarios = $stmt->fetchAll(PDO::FETCH_ASSOC);
    } else {
        // Usar memoria
        $usuarios = $_SESSION['usuarios'];
    }
    
    responder(200, "Usuarios obtenidos correctamente", [
        "total" => count($usuarios),
        "data" => $usuarios
    ]);
}

/**
 * POST - Crear un nuevo usuario
 */
function crearUsuario() {
    $datos = json_decode(file_get_contents("php://input"), true);
    
    // Validación
    if (empty($datos['nombre']) || empty($datos['email'])) {
        responder(400, "Nombre y email son obligatorios");
        return;
    }
    
    $db = conectarDB();
    
    if ($db) {
        // Insertar en MySQL
        $stmt = $db->prepare("INSERT INTO usuarios (nombre, email, rol) VALUES (?, ?, ?)");
        $stmt->execute([
            $datos['nombre'],
            $datos['email'],
            $datos['rol'] ?? 'Estudiante'
        ]);
        
        $nuevoId = $db->lastInsertId();
        $nuevoUsuario = [
            "id" => $nuevoId,
            "nombre" => $datos['nombre'],
            "email" => $datos['email'],
            "rol" => $datos['rol'] ?? 'Estudiante'
        ];
    } else {
        // Insertar en memoria
        $nuevoUsuario = [
            "id" => $_SESSION['nextId']++,
            "nombre" => $datos['nombre'],
            "email" => $datos['email'],
            "rol" => $datos['rol'] ?? 'Estudiante'
        ];
        $_SESSION['usuarios'][] = $nuevoUsuario;
    }
    
    responder(201, "Usuario creado correctamente", ["data" => $nuevoUsuario]);
}

/**
 * PUT - Actualizar un usuario
 */
function actualizarUsuario() {
    $datos = json_decode(file_get_contents("php://input"), true);
    
    if (empty($datos['id'])) {
        responder(400, "ID del usuario es obligatorio");
        return;
    }
    
    $id = $datos['id'];
    
    // Buscar y actualizar en memoria
    foreach ($_SESSION['usuarios'] as $key => &$usuario) {
        if ($usuario['id'] == $id) {
            $usuario['nombre'] = $datos['nombre'] ?? $usuario['nombre'];
            $usuario['email'] = $datos['email'] ?? $usuario['email'];
            $usuario['rol'] = $datos['rol'] ?? $usuario['rol'];
            
            responder(200, "Usuario actualizado correctamente", ["data" => $usuario]);
            return;
        }
    }
    
    responder(404, "Usuario no encontrado");
}

/**
 * DELETE - Eliminar un usuario
 */
function eliminarUsuario() {
    $datos = json_decode(file_get_contents("php://input"), true);
    
    if (empty($datos['id'])) {
        responder(400, "ID del usuario es obligatorio");
        return;
    }
    
    $id = $datos['id'];
    
    foreach ($_SESSION['usuarios'] as $key => $usuario) {
        if ($usuario['id'] == $id) {
            $eliminado = $usuario;
            array_splice($_SESSION['usuarios'], $key, 1);
            
            responder(200, "Usuario eliminado correctamente", ["data" => $eliminado]);
            return;
        }
    }
    
    responder(404, "Usuario no encontrado");
}

/**
 * Función auxiliar para responder en formato JSON
 */
function responder($status, $mensaje, $extra = []) {
    http_response_code($status);
    echo json_encode(array_merge([
        "status" => $status,
        "message" => $mensaje
    ], $extra), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    exit;
}

/*
===== SCRIPT SQL PARA CREAR LA TABLA =====

CREATE DATABASE IF NOT EXISTS diagnostico;

USE diagnostico;

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    rol VARCHAR(50) DEFAULT 'Estudiante',
    creado TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Datos de ejemplo
INSERT INTO usuarios (nombre, email, rol) VALUES
    ('María García', 'maria@email.com', 'Estudiante'),
    ('Juan Pérez', 'juan@email.com', 'Estudiante'),
    ('Ana López', 'ana@email.com', 'Docente');
*/
?>
