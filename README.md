# 🎓 Trabajo de Diagnóstico

> **Diseño e Implementación de Sitios Web Dinámicos**  
> EEST N.º 1 "Eduardo Ader" - Vicente López | 7° Año - Modalidad Programación

---

## 📋 Índice

1. [Parte 1: Conocimientos Previos](#parte-1-conocimientos-previos)
2. [Parte 2: Prueba Práctica](#parte-2-prueba-práctica)
3. [Parte 3: Reflexión y Expectativas](#parte-3-reflexión-y-expectativas)
4. [Estructura del Proyecto](#estructura-del-proyecto)
5. [Cómo Ejecutar](#cómo-ejecutar)

---

## Parte 1: Conocimientos Previos

### 1. Conceptos Básicos

#### a) ¿Qué es un sitio web dinámico y en qué se diferencia de uno estático?

| Característica | Sitio Web Estático | Sitio Web Dinámico |
|----------------|-------------------|-------------------|
| **Contenido** | Fijo, no cambia | Se genera en tiempo real |
| **Interacción** | Mínima | Alta interactividad |
| **Base de datos** | No utiliza | Utiliza BD para almacenar datos |
| **Tecnologías** | HTML, CSS | HTML, CSS, JS + Backend |
| **Ejemplos** | Portfolio simple | Redes sociales, e-commerce |

Un **sitio web dinámico** genera contenido de forma personalizada según el usuario, la fecha u otras variables. Por ejemplo, Facebook muestra un feed diferente para cada usuario.

#### b) Tecnologías para desarrollar sitios web dinámicos

1. **Frontend**: HTML5, CSS3, JavaScript, React, Angular, Vue.js
2. **Backend**: Node.js, PHP, Python (Django/Flask), Ruby on Rails, Java
3. **Bases de datos**: MySQL, PostgreSQL, MongoDB, Firebase
4. **APIs**: REST, GraphQL

#### c) ¿Qué es un gestor de bases de datos?

Un **Sistema de Gestión de Bases de Datos (SGBD)** es un software que permite:
- Crear y administrar bases de datos
- Almacenar, organizar y recuperar datos
- Gestionar usuarios y permisos
- Garantizar la integridad y seguridad de los datos

**Ejemplos**: MySQL, PostgreSQL, MongoDB, SQLite, Oracle

#### d) Lenguajes de programación backend

1. **JavaScript (Node.js)** - Muy popular, mismo lenguaje que frontend
2. **PHP** - Ampliamente usado, especialmente con WordPress
3. **Python** - Usado con Django o Flask, sintaxis clara
4. **Java** - Robusto, usado en aplicaciones empresariales
5. **C#** - Usado con ASP.NET, ecosistema Microsoft

---

### 2. Experiencia Práctica

#### a) ¿Has desarrollado algún sitio web dinámico?

*[Completar con tu experiencia personal]*

> Ejemplo: "Sí, desarrollé un sistema de gestión para un kiosco escolar usando HTML, CSS, JavaScript y LocalStorage para almacenar los productos."

#### b) ¿Has trabajado con frameworks o librerías?

*[Completar según corresponda]*

- React.js / Next.js
- Vue.js / Nuxt.js
- Express.js
- Laravel (PHP)
- Django (Python)

#### c) Familiaridad con bases de datos

*[Indicar nivel: Básico / Intermedio / Avanzado]*

- SQL (MySQL, PostgreSQL)
- NoSQL (MongoDB, Firebase)
- ORMs (Sequelize, Prisma, Eloquent)

---

## Parte 2: Prueba Práctica

### 1. Aplicación HTML, CSS y JavaScript

#### Archivos implementados:

| Archivo | Descripción |
|---------|-------------|
| `index.html` | Estructura HTML semántica con formulario |
| `styles.css` | CSS responsivo con mobile-first |
| `script.js` | Validación de formulario + API REST simulada |

#### Características del formulario:

- ✅ Validación en tiempo real (blur + input)
- ✅ Validación de campos obligatorios
- ✅ Validación de formato de email con regex
- ✅ Validación de rango de edad (16-99)
- ✅ Mensajes de error personalizados
- ✅ Feedback visual (clases .error y .success)
- ✅ Prevención de envío si hay errores

#### Diseño responsivo:

```css
/* Mobile first - columna única */
.form-row {
    display: grid;
    grid-template-columns: 1fr;
}

/* Tablet y desktop - dos columnas */
@media (min-width: 600px) {
    .form-row {
        grid-template-columns: 1fr 1fr;
    }
}
```

---

### 2. Código Backend (Node.js y PHP)

#### Node.js (`server.js`)

```javascript
// Conexión a Express y endpoints REST
const express = require('express');
const app = express();

app.get('/api/usuarios', (req, res) => {
    res.json({ data: usuarios });
});

app.post('/api/usuarios', (req, res) => {
    // Insertar nuevo usuario
});
```

#### PHP (`api.php`)

```php
<?php
// Conexión a MySQL con PDO
$conexion = new PDO("mysql:host=localhost;dbname=diagnostico", "root", "");

// Insertar registro
$stmt = $conexion->prepare("INSERT INTO usuarios (nombre, email) VALUES (?, ?)");
$stmt->execute([$nombre, $email]);

// Recuperar datos
$usuarios = $conexion->query("SELECT * FROM usuarios")->fetchAll();
?>
```

---

### 3. API REST

#### Endpoints implementados:

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/usuarios` | Lista todos los usuarios |
| GET | `/api/usuarios/:id` | Obtiene un usuario |
| POST | `/api/usuarios` | Crea un usuario |
| PUT | `/api/usuarios/:id` | Actualiza un usuario |
| DELETE | `/api/usuarios/:id` | Elimina un usuario |

#### Ejemplo de respuesta JSON:

```json
{
    "status": 200,
    "message": "Usuarios obtenidos correctamente",
    "total": 3,
    "data": [
        {
            "id": 1,
            "nombre": "María García",
            "email": "maria@email.com",
            "rol": "Estudiante"
        }
    ]
}
```

---

## Parte 3: Reflexión y Expectativas

### 1. ¿Qué espero aprender en este curso?

*[Completar con tus expectativas]*

> Ejemplos:
> - Desarrollo de aplicaciones web completas (full-stack)
> - Implementación de autenticación y seguridad
> - Despliegue en servidores de producción
> - Integración con APIs externas
> - Buenas prácticas de desarrollo

### 2. Proyecto o idea a desarrollar

*[Describir tu proyecto ideal]*

> Ejemplos:
> - Sistema de gestión escolar
> - E-commerce para emprendimientos
> - Aplicación de control de gastos
> - Red social para estudiantes

### 3. Fortalezas y debilidades

| Fortalezas | Debilidades |
|------------|-------------|
| *[Completar]* | *[Completar]* |

> Ejemplos:
> - **Fortaleza**: Buen manejo de HTML/CSS
> - **Debilidad**: Poca experiencia con bases de datos

---

## Estructura del Proyecto

```
TP1/
├── index.html      ← Frontend: Estructura HTML
├── styles.css      ← Frontend: Estilos responsivos
├── script.js       ← Frontend: Validación + API simulada
├── server.js       ← Backend: Node.js + Express
├── api.php         ← Backend: PHP alternativo
└── README.md       ← Documentación (este archivo)
```

---

## Cómo Ejecutar

### Opción 1: Solo Frontend (sin servidor)

Abrí `index.html` directamente en el navegador.

### Opción 2: Con Node.js

```bash
# Instalar dependencias
npm init -y
npm install express cors

# Ejecutar servidor
node server.js

# Abrir en navegador: http://localhost:3000
```

### Opción 3: Con PHP

```bash
# Usar XAMPP o servidor PHP local
php -S localhost:8000

# Abrir en navegador: http://localhost:8000
```

---

## 👨‍💻 Autor

**[Tu Nombre]**  
Estudiante de 7° Año - Modalidad Programación  
EEST N.º 1 "Eduardo Ader" - Vicente López

---

> *"El código es poesía que las máquinas entienden."* 💻✨
