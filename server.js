// ===== BACKEND NODE.JS - TRABAJO DE DIAGNÓSTICO =====
// TP1 - Diseño e Implementación de Sitios Web Dinámicos
// EEST N.º 1 "Eduardo Ader" - 7° Año
//
// Este archivo demuestra:
// 1. Conexión a base de datos (MongoDB)
// 2. Inserción de registros
// 3. Recuperación de datos
// 4. API REST básica

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// ===== BASE DE DATOS EN MEMORIA (Simulación) =====
// En un proyecto real, usarías MongoDB o MySQL
let usuarios = [
    { id: 1, nombre: "María García", email: "maria@email.com", rol: "Estudiante", creado: new Date() },
    { id: 2, nombre: "Juan Pérez", email: "juan@email.com", rol: "Estudiante", creado: new Date() },
    { id: 3, nombre: "Ana López", email: "ana@email.com", rol: "Docente", creado: new Date() }
];

let nextId = 4;

// ===== API REST - ENDPOINTS =====

// GET /api/usuarios - Obtener todos los usuarios
app.get('/api/usuarios', (req, res) => {
    res.json({
        status: 200,
        message: "Usuarios obtenidos correctamente",
        total: usuarios.length,
        data: usuarios
    });
});

// GET /api/usuarios/:id - Obtener un usuario por ID
app.get('/api/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const usuario = usuarios.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({
            status: 404,
            message: "Usuario no encontrado"
        });
    }

    res.json({
        status: 200,
        data: usuario
    });
});

// POST /api/usuarios - Crear un nuevo usuario
app.post('/api/usuarios', (req, res) => {
    const { nombre, email, rol } = req.body;

    // Validación básica
    if (!nombre || !email) {
        return res.status(400).json({
            status: 400,
            message: "Nombre y email son obligatorios"
        });
    }

    // Verificar email duplicado
    const existe = usuarios.find(u => u.email === email);
    if (existe) {
        return res.status(409).json({
            status: 409,
            message: "Ya existe un usuario con ese email"
        });
    }

    // Crear nuevo usuario
    const nuevoUsuario = {
        id: nextId++,
        nombre,
        email,
        rol: rol || "Estudiante",
        creado: new Date()
    };

    usuarios.push(nuevoUsuario);

    res.status(201).json({
        status: 201,
        message: "Usuario creado correctamente",
        data: nuevoUsuario
    });
});

// PUT /api/usuarios/:id - Actualizar un usuario
app.put('/api/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = usuarios.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({
            status: 404,
            message: "Usuario no encontrado"
        });
    }

    const { nombre, email, rol } = req.body;
    usuarios[index] = {
        ...usuarios[index],
        nombre: nombre || usuarios[index].nombre,
        email: email || usuarios[index].email,
        rol: rol || usuarios[index].rol
    };

    res.json({
        status: 200,
        message: "Usuario actualizado correctamente",
        data: usuarios[index]
    });
});

// DELETE /api/usuarios/:id - Eliminar un usuario
app.delete('/api/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = usuarios.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({
            status: 404,
            message: "Usuario no encontrado"
        });
    }

    const eliminado = usuarios.splice(index, 1)[0];

    res.json({
        status: 200,
        message: "Usuario eliminado correctamente",
        data: eliminado
    });
});

// ===== SERVIDOR =====
app.listen(PORT, () => {
    console.log(`
    ========================================
    🚀 Servidor iniciado en http://localhost:${PORT}
    ========================================
    
    📚 Endpoints disponibles:
    
    GET    /api/usuarios      → Listar todos los usuarios
    GET    /api/usuarios/:id  → Obtener un usuario
    POST   /api/usuarios      → Crear un usuario
    PUT    /api/usuarios/:id  → Actualizar un usuario
    DELETE /api/usuarios/:id  → Eliminar un usuario
    
    ========================================
    `);
});

/*
===== EJEMPLO DE CONEXIÓN A MONGODB (Código comentado) =====

const { MongoClient } = require('mongodb');

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function conectarDB() {
    try {
        await client.connect();
        console.log("✅ Conectado a MongoDB");
        
        const db = client.db("diagnostico");
        const collection = db.collection("usuarios");
        
        // Insertar un registro
        const resultado = await collection.insertOne({
            nombre: "Nuevo Usuario",
            email: "nuevo@email.com",
            rol: "Estudiante",
            creado: new Date()
        });
        console.log("📝 Usuario insertado:", resultado.insertedId);
        
        // Recuperar todos los datos
        const usuarios = await collection.find({}).toArray();
        console.log("👥 Usuarios:", usuarios);
        
    } catch (error) {
        console.error("❌ Error:", error);
    }
}

===== EJEMPLO DE CONEXIÓN A MYSQL (Código comentado) =====

const mysql = require('mysql2/promise');

async function conectarMySQL() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'diagnostico'
    });
    
    console.log("✅ Conectado a MySQL");
    
    // Insertar un registro
    await connection.execute(
        'INSERT INTO usuarios (nombre, email, rol) VALUES (?, ?, ?)',
        ['Nuevo Usuario', 'nuevo@email.com', 'Estudiante']
    );
    
    // Recuperar todos los datos
    const [rows] = await connection.execute('SELECT * FROM usuarios');
    console.log("👥 Usuarios:", rows);
    
    await connection.end();
}
*/
