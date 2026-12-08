// cargar citas de localStorage
const citasDefault = [
    { id: 1, cliente: "Monse", correo: "monse@correo.com", servicio: "Corte de Cabello", fecha: "15/11/2026", hora: "09:00 AM", precio: 5000, estado: "Confirmada" },
    { id: 2, cliente: "Monse", correo: "monse@correo.com", servicio: "Combo Completo",   fecha: "20/11/2026", hora: "02:00 PM", precio: 7500, estado: "Confirmada" },
    { id: 3, cliente: "Monse", correo: "monse@correo.com", servicio: "Arreglo de Barba", fecha: "02/11/2026", hora: "11:00 AM", precio: 3500, estado: "Atendida" },
    { id: 4, cliente: "Monse", correo: "monse@correo.com", servicio: "Limpieza Facial",  fecha: "28/10/2026", hora: "04:00 PM", precio: 6000, estado: "Cancelada" }
];
if (!localStorage.getItem("citas")) {
    localStorage.setItem("citas", JSON.stringify(citasDefault));
}
const citas = JSON.parse(localStorage.getItem("citas")) || [];
const usuarioActual = JSON.parse(localStorage.getItem("usuarioActual"));
const citasUsuario = usuarioActual ? citas.filter(c => c.correo === usuarioActual.correo) : citas;

// agarrar elementos de la pagina
const cuerpoTablaCitas = document.getElementById("cuerpoTablaCitas");
const tablaCitas = document.getElementById("tablaCitas");
const mensajeSinCitas = document.getElementById("mensajeSinCitas");
const alertaExito = document.getElementById("alertaExito");

// colores
const clasesEstado = {
    "Confirmada": "abierto",   // verde
    "Cancelada": "cerrado",    // rojo
    "Atendida": "atendida"     // azul
};

// poner signo de colones y comas al precio
function formatearPrecio(precio) {
    return "₡" + precio.toLocaleString("en-US");
}

// mostrar cuadro de alerta
function mostrarAlerta(alerta, mensaje) {
    alerta.textContent = mensaje;
    alerta.classList.add("mostrar");
}

// dibujar tabla de citas
function dibujarTabla() {

    // revisar si no hay citas
    if (citasUsuario.length === 0) {
        tablaCitas.hidden = true;
        mensajeSinCitas.hidden = false;
        return;
    }

    tablaCitas.hidden = false;
    mensajeSinCitas.hidden = true;

    let filas = "";
    for (const cita of citasUsuario) {

        // mostrar boton cancelar solo si esta confirmada
        let accion = "-";
        if (cita.estado === "Confirmada") {
            accion = `<button type="button" class="btn btnPeligro" data-id="${cita.id}">Cancelar</button>`;
        }

        filas += `
            <tr>
                <td>${cita.servicio}</td>
                <td>${cita.fecha}</td>
                <td>${cita.hora}</td>
                <td>${formatearPrecio(cita.precio)}</td>
                <td><span class="badge-estado ${clasesEstado[cita.estado]}">${cita.estado}</span></td>
                <td>${accion}</td>
            </tr>`;
    }

    cuerpoTablaCitas.innerHTML = filas;
}

// cancelar cita
function cancelarCita(id) {
    const cita = citas.find(function(c) {
        return c.id === id;
    });

    if (!confirm(`seguro que quieres cancelar tu cita de ${cita.servicio} el ${cita.fecha} a las ${cita.hora}?`)) {
        return;
    }

    cita.estado = "Cancelada";
    localStorage.setItem("citas", JSON.stringify(citas));
    dibujarTabla();
    mostrarAlerta(alertaExito, "La cita fue cancelada con exito.");
}

// revisar clics en los botones cancelar de la tabla
cuerpoTablaCitas.addEventListener("click", function(event) {
    if (event.target.tagName === "BUTTON" && event.target.dataset.id) {
        cancelarCita(Number(event.target.dataset.id));
    }
});

// cargar tabla al inicio
dibujarTabla();
