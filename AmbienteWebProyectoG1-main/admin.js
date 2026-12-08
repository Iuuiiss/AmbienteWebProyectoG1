// datos iniciales si no hay nada en localStorage
const serviciosDefault = [
    { id: 1, nombre: "Corte de Cabello", duracion: 30, precio: 5000 },
    { id: 2, nombre: "Arreglo de Barba", duracion: 20, precio: 3500 },
    { id: 3, nombre: "Combo Completo",   duracion: 50, precio: 7500 },
    { id: 4, nombre: "Limpieza Facial",  duracion: 40, precio: 6000 }
];
if (!localStorage.getItem("servicios")) {
    localStorage.setItem("servicios", JSON.stringify(serviciosDefault));
}
const servicios = JSON.parse(localStorage.getItem("servicios"));

const horariosDefault = [
    { dia: "Lunes",     apertura: "09:00 AM", cierre: "06:00 PM", abierto: true },
    { dia: "Martes",    apertura: "09:00 AM", cierre: "06:00 PM", abierto: true },
    { dia: "Miercoles", apertura: "09:00 AM", cierre: "06:00 PM", abierto: true },
    { dia: "Jueves",    apertura: "09:00 AM", cierre: "06:00 PM", abierto: true },
    { dia: "Viernes",   apertura: "09:00 AM", cierre: "06:00 PM", abierto: true },
    { dia: "Sabado",    apertura: "09:00 AM", cierre: "04:00 PM", abierto: true },
    { dia: "Domingo",   apertura: "-",        cierre: "-",        abierto: false }
];
if (!localStorage.getItem("horarios")) {
    localStorage.setItem("horarios", JSON.stringify(horariosDefault));
}
const horarios = JSON.parse(localStorage.getItem("horarios"));

const citas = JSON.parse(localStorage.getItem("citas")) || [];
const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

// utilidades

const alertaError = document.getElementById("alertaError");
const alertaExito = document.getElementById("alertaExito");

// colores estado
const clasesEstado = {
    "Confirmada": "abierto",   // verde
    "Cancelada": "cerrado",    // rojo
    "Atendida": "atendida"     // azul
};

// poner signo de colones y comas al precio
function formatearPrecio(precio) {
    return "₡" + precio.toLocaleString("en-US");
}

// poner o quitar mensaje de error en el campo
function mostrarErrorCampo(elementoError, mensaje) {
    elementoError.textContent = mensaje;
}

// mostrar cuadro de alerta
function mostrarAlerta(alerta, mensaje) {
    alerta.textContent = mensaje;
    alerta.classList.add("mostrar");
}

// ocultar alertas antes de revisar de nuevo
function ocultarAlertas() {
    alertaError.classList.remove("mostrar");
    alertaExito.classList.remove("mostrar");
}

// buscar elemento por id en la lista
function buscarPorId(arreglo, id) {
    return arreglo.find(function(elemento) {
        return elemento.id === id;
    });
}

// menu lateral: muestra solo la seccion elegida

const enlacesMenu = document.querySelectorAll(".panelMenu a");
const secciones = document.querySelectorAll(".seccionPanel");

for (const enlace of enlacesMenu) {
    enlace.addEventListener("click", function(event) {

        // evitar salto arriba al tocar el link
        event.preventDefault();
        ocultarAlertas();

        // marcar enlace activo en menu
        for (const otro of enlacesMenu) {
            otro.classList.remove("activo");
        }
        enlace.classList.add("activo");

        // mostrar seccion seleccionada
        for (const seccion of secciones) {
            seccion.hidden = seccion.id !== enlace.dataset.seccion;
        }
    });
}

// seccion servicios

const formServicio = document.getElementById("formServicio");
const tituloFormServicio = document.getElementById("tituloFormServicio");
const btnGuardarServicio = document.getElementById("btnGuardarServicio");
const btnCancelarEdicion = document.getElementById("btnCancelarEdicion");
const inputNombreServicio = document.getElementById("nombreServicio");
const inputDuracionServicio = document.getElementById("duracionServicio");
const inputPrecioServicio = document.getElementById("precioServicio");
const inputDescripcionServicio = document.getElementById("descripcionServicio");
const errorNombreServicio = document.getElementById("errorNombreServicio");
const errorDuracionServicio = document.getElementById("errorDuracionServicio");
const errorPrecioServicio = document.getElementById("errorPrecioServicio");
const cuerpoTablaServicios = document.getElementById("cuerpoTablaServicios");

// guardar id si se edita
let idServicioEditando = null;


// revisar que el nombre tenga minimo 3 letras
function validarNombreServicio() {
    if (inputNombreServicio.value.trim() === "") {
        return "El nombre del servicio es obligatorio.";
    }
    return "";
}

// revisar duracion
function validarDuracionServicio() {
    const texto = inputDuracionServicio.value;
    const duracion = Number(texto);
    if (texto === "") {
        return "La duracion es obligatoria.";
    }
    if (!Number.isInteger(duracion) || duracion < 10 || duracion > 180) {
        return "La duracion debe ser un numero entero entre 10 y 180 minutos.";
    }
    return "";
}

// revisar precio
function validarPrecioServicio() {
    const texto = inputPrecioServicio.value;
    const precio = Number(texto);
    if (texto === "") {
        return "El precio es obligatorio.";
    }
    if (isNaN(precio) || precio <= 0) {
        return "El precio debe ser mayor a 0.";
    }
    return "";
}

// dibujar tabla de servicios
function dibujarServicios() {
    let filas = "";
    for (const servicio of servicios) {
        filas += `
            <tr>
                <td>${servicio.nombre}</td>
                <td>${servicio.duracion} min</td>
                <td>${formatearPrecio(servicio.precio)}</td>
                <td>
                    <button type="button" class="btn btn-secondary" data-accion="editar" data-id="${servicio.id}">Editar</button>
                    <button type="button" class="btn btnPeligro" data-accion="eliminar" data-id="${servicio.id}">Eliminar</button>
                </td>
            </tr>`;
    }

    if (servicios.length === 0) {
        filas = `<tr><td colspan="4">No hay servicios registrados.</td></tr>`;
    }

    cuerpoTablaServicios.innerHTML = filas;
    localStorage.setItem("servicios", JSON.stringify(servicios));
}

// limpiar form de servicio
function limpiarFormServicio() {
    formServicio.reset();
    idServicioEditando = null;
    tituloFormServicio.textContent = "Agregar servicio";
    btnGuardarServicio.textContent = "Agregar servicio";
    btnCancelarEdicion.hidden = true;
    mostrarErrorCampo(errorNombreServicio, "");
    mostrarErrorCampo(errorDuracionServicio, "");
    mostrarErrorCampo(errorPrecioServicio, "");
}

// cargar datos para editar servicio
function editarServicio(id) {
    const servicio = buscarPorId(servicios, id);
    limpiarFormServicio();

    idServicioEditando = id;
    inputNombreServicio.value = servicio.nombre;
    inputDuracionServicio.value = servicio.duracion;
    inputPrecioServicio.value = servicio.precio;
    inputDescripcionServicio.value = servicio.descripcion || "";

    tituloFormServicio.textContent = "Editar servicio";
    btnGuardarServicio.textContent = "Guardar cambios";
    btnCancelarEdicion.hidden = false;
    inputNombreServicio.focus();
}

// eliminar servicio
function eliminarServicio(id) {
    const servicio = buscarPorId(servicios, id);
    if (!confirm(`seguro que quieres eliminar el servicio "${servicio.nombre}"?`)) {
        return;
    }

    // quitar de la lista
    const posicion = servicios.indexOf(servicio);
    servicios.splice(posicion, 1);

    // limpiar si estaba editando este
    if (idServicioEditando === id) {
        limpiarFormServicio();
    }

    dibujarServicios();
    mostrarAlerta(alertaExito, "Servicio eliminado con exito.");
}

// revisar el campo mientras escribe para limpiar error
inputNombreServicio.addEventListener("input", function() {
    if (errorNombreServicio.textContent !== "") {
        mostrarErrorCampo(errorNombreServicio, validarNombreServicio());
    }
    ocultarAlertas();
});

inputDuracionServicio.addEventListener("input", function() {
    if (errorDuracionServicio.textContent !== "") {
        mostrarErrorCampo(errorDuracionServicio, validarDuracionServicio());
    }
    ocultarAlertas();
});

inputPrecioServicio.addEventListener("input", function() {
    if (errorPrecioServicio.textContent !== "") {
        mostrarErrorCampo(errorPrecioServicio, validarPrecioServicio());
    }
    ocultarAlertas();
});

// guardar o editar servicio
formServicio.addEventListener("submit", function(event) {
    event.preventDefault();
    ocultarAlertas();

    const mensajeNombre = validarNombreServicio();
    const mensajeDuracion = validarDuracionServicio();
    const mensajePrecio = validarPrecioServicio();

    mostrarErrorCampo(errorNombreServicio, mensajeNombre);
    mostrarErrorCampo(errorDuracionServicio, mensajeDuracion);
    mostrarErrorCampo(errorPrecioServicio, mensajePrecio);

    if (mensajeNombre !== "" || mensajeDuracion !== "" || mensajePrecio !== "") {
        mostrarAlerta(alertaError, "revisar los campos marcados");
        return;
    }

    const nombre = inputNombreServicio.value.trim();
    const duracion = Number(inputDuracionServicio.value);
    const precio = Number(inputPrecioServicio.value);
    const descripcion = inputDescripcionServicio.value.trim();

    if (idServicioEditando === null) {
        servicios.push({ id: Date.now(), nombre: nombre, duracion: duracion, precio: precio, descripcion: descripcion });
        mostrarAlerta(alertaExito, "Servicio agregado con exito.");
    } else {
        const servicio = buscarPorId(servicios, idServicioEditando);
        servicio.nombre = nombre;
        servicio.duracion = duracion;
        servicio.precio = precio;
        servicio.descripcion = descripcion;
        mostrarAlerta(alertaExito, "Servicio actualizado con exito.");
    }

    limpiarFormServicio();
    dibujarServicios();
});

btnCancelarEdicion.addEventListener("click", function() {
    limpiarFormServicio();
    ocultarAlertas();
});

// revisar botones de editar o eliminar en la tabla
cuerpoTablaServicios.addEventListener("click", function(event) {
    if (event.target.tagName !== "BUTTON") {
        return;
    }
    const boton = event.target;

    ocultarAlertas();
    const id = Number(boton.dataset.id);

    if (boton.dataset.accion === "editar") {
        editarServicio(id);
    } else if (boton.dataset.accion === "eliminar") {
        eliminarServicio(id);
    }
});

// seccion horarios

const cuerpoTablaHorarios = document.getElementById("cuerpoTablaHorarios");

function dibujarHorarios() {
    let filas = "";
    for (const horario of horarios) {
        let estado = `<span class="badge-estado cerrado">Cerrado</span>`;
        if (horario.abierto) {
            estado = `<span class="badge-estado abierto">Abierto</span>`;
        }

        filas += `
            <tr>
                <td>${horario.dia}</td>
                <td>${horario.apertura}</td>
                <td>${horario.cierre}</td>
                <td>${estado}</td>
            </tr>`;
    }
    cuerpoTablaHorarios.innerHTML = filas;
}

// seccion citas

const cuerpoTablaCitas = document.getElementById("cuerpoTablaCitas");

function dibujarCitas() {
    let filas = "";
    for (const cita of citas) {

        // mostrar botones solo si esta confirmada
        let acciones = "-";
        if (cita.estado === "Confirmada") {
            acciones = `
                <button type="button" class="btn btn-primary" data-accion="atender" data-id="${cita.id}">Marcar atendida</button>
                <button type="button" class="btn btnPeligro" data-accion="cancelar" data-id="${cita.id}">Cancelar</button>`;
        }

        filas += `
            <tr>
                <td>${cita.cliente}</td>
                <td>${cita.servicio}</td>
                <td>${cita.fecha}</td>
                <td>${cita.hora}</td>
                <td><span class="badge-estado ${clasesEstado[cita.estado]}">${cita.estado}</span></td>
                <td>${acciones}</td>
            </tr>`;
    }
    cuerpoTablaCitas.innerHTML = filas;
    localStorage.setItem("citas", JSON.stringify(citas));
}

cuerpoTablaCitas.addEventListener("click", function(event) {
    if (event.target.tagName !== "BUTTON") {
        return;
    }
    const boton = event.target;

    ocultarAlertas();
    const cita = buscarPorId(citas, Number(boton.dataset.id));

    if (boton.dataset.accion === "cancelar") {
        if (!confirm(`seguro que quieres cancelar la cita de ${cita.cliente} el ${cita.fecha} a las ${cita.hora}?`)) {
            return;
        }
        cita.estado = "Cancelada";
        mostrarAlerta(alertaExito, "La cita fue cancelada con exito.");
    } else if (boton.dataset.accion === "atender") {
        cita.estado = "Atendida";
        mostrarAlerta(alertaExito, "La cita se marco como atendida.");
    }

    dibujarCitas();
});

// seccion usuarios

const cuerpoTablaUsuarios = document.getElementById("cuerpoTablaUsuarios");

function dibujarUsuarios() {
    let filas = "";
    for (const usuario of usuarios) {

        // cambiar color y boton segun estado del usuario
        let estado = `<span class="badge-estado cerrado">Inactivo</span>`;
        let boton = `<button type="button" class="btn btn-primary" data-id="${usuario.id}">Activar</button>`;
        if (usuario.activo) {
            estado = `<span class="badge-estado abierto">Activo</span>`;
            boton = `<button type="button" class="btn btnPeligro" data-id="${usuario.id}">Desactivar</button>`;
        }

        filas += `
            <tr>
                <td>${usuario.nombre}</td>
                <td>${usuario.correo}</td>
                <td>${usuario.telefono}</td>
                <td>${estado}</td>
                <td>${boton}</td>
            </tr>`;
    }
    cuerpoTablaUsuarios.innerHTML = filas;
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

cuerpoTablaUsuarios.addEventListener("click", function(event) {
    if (event.target.tagName !== "BUTTON") {
        return;
    }
    const boton = event.target;

    ocultarAlertas();
    const usuario = buscarPorId(usuarios, Number(boton.dataset.id));

    // cambiar estado activo o inactivo
    usuario.activo = !usuario.activo;

    if (usuario.activo) {
        mostrarAlerta(alertaExito, `${usuario.nombre} fue activado.`);
    } else {
        mostrarAlerta(alertaExito, `${usuario.nombre} fue desactivado.`);
    }

    dibujarUsuarios();
});

// dibujar tablas al cargar la pagina

dibujarServicios();
dibujarHorarios();
dibujarCitas();
dibujarUsuarios();
