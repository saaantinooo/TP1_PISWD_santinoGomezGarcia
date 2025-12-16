// ===== TRABAJO DE DIAGNÓSTICO =====
// TP1 - Diseño e Implementación de Sitios Web Dinámicos
// EEST N.º 1 "Eduardo Ader" - 7° Año

// ===== VALIDACIÓN DE FORMULARIO =====

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registroForm');

    // Agregar validación en tiempo real
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validarCampo(input));
        input.addEventListener('input', () => limpiarError(input));
    });

    // Validar al enviar
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validarFormulario()) {
            // Si el formulario es válido, mostrar éxito
            mostrarToast('✅ Formulario enviado correctamente!', 'success');

            // Simular envío al servidor
            console.log('Datos del formulario:', obtenerDatosFormulario());

            // Resetear el formulario después de un momento
            setTimeout(() => {
                form.reset();
                limpiarTodosLosErrores();
            }, 2000);
        } else {
            mostrarToast('❌ Por favor, corregí los errores del formulario', 'error');
        }
    });
});

// Validar un campo específico
function validarCampo(input) {
    const id = input.id;
    let esValido = true;
    let mensaje = '';

    switch (id) {
        case 'nombre':
            if (!input.value.trim()) {
                esValido = false;
                mensaje = 'El nombre es obligatorio';
            } else if (input.value.trim().length < 3) {
                esValido = false;
                mensaje = 'El nombre debe tener al menos 3 caracteres';
            } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(input.value)) {
                esValido = false;
                mensaje = 'El nombre solo puede contener letras';
            }
            break;

        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!input.value.trim()) {
                esValido = false;
                mensaje = 'El correo electrónico es obligatorio';
            } else if (!emailRegex.test(input.value)) {
                esValido = false;
                mensaje = 'Ingresá un correo electrónico válido';
            }
            break;

        case 'edad':
            const edad = parseInt(input.value);
            if (!input.value) {
                esValido = false;
                mensaje = 'La edad es obligatoria';
            } else if (isNaN(edad) || edad < 16 || edad > 99) {
                esValido = false;
                mensaje = 'La edad debe estar entre 16 y 99 años';
            }
            break;

        case 'telefono':
            // Teléfono es opcional, pero si tiene valor, validar formato
            if (input.value && !/^[\d\-\s\+()]{8,20}$/.test(input.value)) {
                esValido = false;
                mensaje = 'Ingresá un número de teléfono válido';
            }
            break;

        case 'curso':
            if (!input.value) {
                esValido = false;
                mensaje = 'Seleccioná un curso';
            }
            break;

        case 'terminos':
            if (!input.checked) {
                esValido = false;
                mensaje = 'Debés aceptar los términos y condiciones';
            }
            break;
    }

    // Mostrar resultado de validación
    const errorElement = document.getElementById(`${id}Error`);
    if (errorElement) {
        errorElement.textContent = mensaje;
    }

    if (esValido) {
        input.classList.remove('error');
        input.classList.add('success');
    } else {
        input.classList.remove('success');
        input.classList.add('error');
    }

    return esValido;
}

// Validar todo el formulario
function validarFormulario() {
    const campos = ['nombre', 'email', 'edad', 'curso', 'terminos'];
    let todoValido = true;

    campos.forEach(campo => {
        const input = document.getElementById(campo);
        if (!validarCampo(input)) {
            todoValido = false;
        }
    });

    return todoValido;
}

// Limpiar error de un campo
function limpiarError(input) {
    const errorElement = document.getElementById(`${input.id}Error`);
    if (errorElement) {
        errorElement.textContent = '';
    }
    input.classList.remove('error');
}

// Limpiar todos los errores
function limpiarTodosLosErrores() {
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.classList.remove('error', 'success');
        const errorElement = document.getElementById(`${input.id}Error`);
        if (errorElement) {
            errorElement.textContent = '';
        }
    });
}

// Obtener datos del formulario
function obtenerDatosFormulario() {
    return {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        edad: document.getElementById('edad').value,
        telefono: document.getElementById('telefono').value,
        curso: document.getElementById('curso').value,
        experiencia: document.getElementById('experiencia').value,
        terminos: document.getElementById('terminos').checked
    };
}

// ===== API REST - SIMULACIÓN =====

// Base de datos simulada de usuarios
let usuariosDB = [
    { id: 1, nombre: "María García", email: "maria@email.com", rol: "Estudiante" },
    { id: 2, nombre: "Juan Pérez", email: "juan@email.com", rol: "Estudiante" },
    { id: 3, nombre: "Ana López", email: "ana@email.com", rol: "Docente" }
];

// Endpoint GET /api/usuarios - Obtener todos los usuarios
function apiGetUsuarios() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                status: 200,
                data: usuariosDB,
                message: "Usuarios obtenidos correctamente"
            });
        }, 500); // Simular latencia de red
    });
}

// Endpoint POST /api/usuarios - Agregar un usuario
function apiPostUsuario(usuario) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const nuevoUsuario = {
                id: usuariosDB.length + 1,
                ...usuario
            };
            usuariosDB.push(nuevoUsuario);
            resolve({
                status: 201,
                data: nuevoUsuario,
                message: "Usuario creado correctamente"
            });
        }, 300);
    });
}

// Cargar usuarios desde la API
document.getElementById('cargarUsuarios').addEventListener('click', async () => {
    const container = document.getElementById('usuariosContainer');
    container.innerHTML = '<p class="empty-state">Cargando usuarios...</p>';

    try {
        const response = await apiGetUsuarios();

        if (response.data.length === 0) {
            container.innerHTML = '<p class="empty-state">No hay usuarios registrados</p>';
            return;
        }

        container.innerHTML = response.data.map(usuario => `
            <div class="usuario-card">
                <div class="usuario-avatar">${usuario.nombre.charAt(0)}</div>
                <h4>${usuario.nombre}</h4>
                <p>${usuario.email}</p>
                <p><strong>${usuario.rol}</strong></p>
            </div>
        `).join('');

        mostrarToast('✅ Usuarios cargados correctamente', 'success');

    } catch (error) {
        container.innerHTML = '<p class="empty-state">Error al cargar los usuarios</p>';
        mostrarToast('❌ Error al conectar con la API', 'error');
    }
});

// Agregar usuario demo
document.getElementById('agregarUsuario').addEventListener('click', async () => {
    const nombres = ['Carlos', 'Laura', 'Diego', 'Sofía', 'Martín'];
    const nombreAleatorio = nombres[Math.floor(Math.random() * nombres.length)];

    const nuevoUsuario = {
        nombre: `${nombreAleatorio} Demo`,
        email: `${nombreAleatorio.toLowerCase()}@demo.com`,
        rol: "Estudiante"
    };

    try {
        const response = await apiPostUsuario(nuevoUsuario);
        mostrarToast(`✅ Usuario "${response.data.nombre}" agregado!`, 'success');

        // Recargar la lista
        document.getElementById('cargarUsuarios').click();

    } catch (error) {
        mostrarToast('❌ Error al agregar usuario', 'error');
    }
});

// ===== TOAST NOTIFICATION =====

function mostrarToast(mensaje, tipo = '') {
    const toast = document.getElementById('toast');
    toast.textContent = mensaje;
    toast.className = 'toast';
    if (tipo) toast.classList.add(tipo);
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== LOG INICIAL =====
console.log('🎓 TP1 - Diagnóstico cargado correctamente');
console.log('📚 Diseño e Implementación de Sitios Web Dinámicos');
