// reiniciar presets una vez si habia datos viejos
if (localStorage.getItem("presetVersion") !== "2") {
    localStorage.clear();
    localStorage.setItem("presetVersion", "2");
}

// presets iniciales en localStorage
if (!localStorage.getItem("servicios")) {
    localStorage.setItem("servicios", JSON.stringify([
        { id: 1, nombre: "Corte de Cabello", duracion: 30, precio: 5000, descripcion: "Corte personalizado segun tu estilo, con acabado y peinado incluidos." },
        { id: 2, nombre: "Arreglo de Barba", duracion: 20, precio: 3500, descripcion: "Perfilado y recorte de barba con navaja y toalla caliente." },
        { id: 3, nombre: "Combo Completo",   duracion: 50, precio: 7500, descripcion: "Corte de cabello y arreglo de barba en una sola cita." },
        { id: 4, nombre: "Limpieza Facial",  duracion: 40, precio: 6000, descripcion: "Limpieza profunda del rostro para eliminar impurezas e hidratar la piel." }
    ]));
}
if (!localStorage.getItem("usuarios")) {
    localStorage.setItem("usuarios", JSON.stringify([
        { id: 1, nombre: "Monse", correo: "monse@correo.com", telefono: "8888-8888", contrasena: "monse1234", activo: true }
    ]));
}
if (!localStorage.getItem("citas")) {
    localStorage.setItem("citas", JSON.stringify([
        { id: 1, cliente: "Monse", correo: "monse@correo.com", servicio: "Corte de Cabello", fecha: "15/11/2026", hora: "09:00 AM", precio: 5000, estado: "Confirmada" },
        { id: 2, cliente: "Monse", correo: "monse@correo.com", servicio: "Combo Completo",   fecha: "20/11/2026", hora: "02:00 PM", precio: 7500, estado: "Confirmada" },
        { id: 3, cliente: "Monse", correo: "monse@correo.com", servicio: "Arreglo de Barba", fecha: "02/11/2026", hora: "11:00 AM", precio: 3500, estado: "Atendida" },
        { id: 4, cliente: "Monse", correo: "monse@correo.com", servicio: "Limpieza Facial",  fecha: "28/10/2026", hora: "04:00 PM", precio: 6000, estado: "Cancelada" }
    ]));
}

// agarrar elementos del form para revisar datos
const formulario = document.getElementById("formCita");

if (formulario) {
    const inputNombre = document.getElementById("nombre");
    const inputCorreo = document.getElementById("correo");
    const inputTelefono = document.getElementById("telefono");
    const selectServicio = document.getElementById("servicio");
    // cargar servicios guardados por el admin
    const serviciosLS = JSON.parse(localStorage.getItem("servicios"));
    if (serviciosLS && serviciosLS.length > 0) {
        let opciones = '<option value="">Selecciona un servicio</option>';
        let tarjetas = "";
        for (const s of serviciosLS) {
            opciones += `<option value="${s.nombre}">${s.nombre} - ₡${Number(s.precio).toLocaleString("en-US")}</option>`;
            tarjetas += `
                <article class="servicioCard">
                    <h3>${s.nombre}</h3>
                    <p>${s.descripcion || "Servicio disponible en TurnoFacil."}</p>
                    <ul>
                        <li>Duracion: ${s.duracion} minutos</li>
                    </ul>
                    <span class="precioServicio">₡ ${Number(s.precio).toLocaleString("en-US")}</span>
                </article>`;
        }
        selectServicio.innerHTML = opciones;
        const cardsContenedor = document.querySelector(".cards-servicios");
        if (cardsContenedor) {
            cardsContenedor.innerHTML = tarjetas;
        }
        const statServicios = document.getElementById("statServicios");
        if (statServicios) {
            statServicios.textContent = serviciosLS.length;
        }
    }
    const inputFecha = document.getElementById("fecha");
    const selectHora = document.getElementById("hora");
    const errorNombre = document.getElementById("errorNombre");
    const errorCorreo = document.getElementById("errorCorreo");
    const errorTelefono = document.getElementById("errorTelefono");
    const errorServicio = document.getElementById("errorServicio");
    const errorFecha = document.getElementById("errorFecha");
    const errorHora = document.getElementById("errorHora");
    const alertaError = document.getElementById("alertaError");
    const alertaExito = document.getElementById("alertaExito");

    // revisar que el correo tenga arroba y punto
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // revisar telefono de 8 digitos con o sin guion
    const formatoTelefono = /^\d{4}-?\d{4}$/;

    // convertir texto del input fecha a fecha local
    function convertirFecha(texto) {
        let partes = texto.split("-");
        return new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]));
    }

    // sacar fecha de hoy a las 00:00
    function obtenerHoy() {
        let hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        return hoy;
    }

    // cambiar formato a dia/mes/ano
    function formatearFecha(texto) {
        let partes = texto.split("-");
        return partes[2] + "/" + partes[1] + "/" + partes[0];
    }

    // revisar que el nombre tenga minimo 3 letras
    function validarNombre() {
        const nombre = inputNombre.value.trim();
        if (nombre === "") {
            return "El nombre es obligatorio.";
        }
        if (nombre.length < 3) {
            return "El nombre debe tener al menos 3 caracteres.";
        }
        return "";
    }

    // revisar que el correo no venga vacio
    function validarCorreo() {
        const correo = inputCorreo.value.trim();
        if (correo === "") {
            return "El correo es obligatorio.";
        }
        if (!formatoCorreo.test(correo)) {
            return "ingresa un correo valido, por ejemplo correo@ejemplo.com.";
        }
        return "";
    }

    // revisar los 8 digitos del telefono
    function validarTelefono() {
        const telefono = inputTelefono.value.trim();
        if (telefono === "") {
            return "El telefono es obligatorio.";
        }
        if (!formatoTelefono.test(telefono)) {
            return "ingresa un telefono de 8 digitos, por ejemplo 8888-8888.";
        }
        return "";
    }

    // revisar si escogio servicio
    function validarServicio() {
        if (selectServicio.value === "") {
            return "selecciona un servicio.";
        }
        return "";
    }

    // revisar que la fecha no sea pasada ni domingo
    function validarFecha() {
        if (inputFecha.value === "") {
            return "La fecha es obligatoria.";
        }

        const fecha = convertirFecha(inputFecha.value);

        if (fecha < obtenerHoy()) {
            return "La fecha no puede ser anterior a hoy.";
        }
        // domingo es 0
        if (fecha.getDay() === 0) {
            return "Los domingos estamos cerrados. elige otro dia.";
        }
        return "";
    }

    // revisar hora y limite de los sabados
    function validarHora() {
        if (selectHora.value === "") {
            return "selecciona una hora.";
        }

        // limitar sabados hasta las 3pm
        
        if (inputFecha.value !== "" && convertirFecha(inputFecha.value).getDay() === 6 && selectHora.value > "15:00") {
            return "Los sabados cerramos a las 4:00 PM. elige una hora hasta las 03:00 PM.";
        }
        return "";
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

    // limpiar error al cambiar el campo
    
    function revalidarAlCambiar(campo, evento, elementoError, validar) {
        campo.addEventListener(evento, function() {
            if (elementoError.textContent !== "") {
                mostrarErrorCampo(elementoError, validar());
            }
            ocultarAlertas();
        });
    }

    revalidarAlCambiar(inputNombre, "input", errorNombre, validarNombre);
    revalidarAlCambiar(inputCorreo, "input", errorCorreo, validarCorreo);
    revalidarAlCambiar(inputTelefono, "input", errorTelefono, validarTelefono);
    revalidarAlCambiar(selectServicio, "change", errorServicio, validarServicio);
    revalidarAlCambiar(inputFecha, "change", errorFecha, validarFecha);
    revalidarAlCambiar(selectHora, "change", errorHora, validarHora);

    // revisar hora si cambia la fecha
    
    inputFecha.addEventListener("change", function() {
        if (errorHora.textContent !== "") {
            mostrarErrorCampo(errorHora, validarHora());
        }
    });

    // revisar datos al enviar el form
    formulario.addEventListener("submit", function(event) {

        // evitar recargar la pagina al enviar
        event.preventDefault();
        ocultarAlertas();

        const mensajeNombre = validarNombre();
        const mensajeCorreo = validarCorreo();
        const mensajeTelefono = validarTelefono();
        const mensajeServicio = validarServicio();
        const mensajeFecha = validarFecha();
        const mensajeHora = validarHora();

        mostrarErrorCampo(errorNombre, mensajeNombre);
        mostrarErrorCampo(errorCorreo, mensajeCorreo);
        mostrarErrorCampo(errorTelefono, mensajeTelefono);
        mostrarErrorCampo(errorServicio, mensajeServicio);
        mostrarErrorCampo(errorFecha, mensajeFecha);
        mostrarErrorCampo(errorHora, mensajeHora);

        if (mensajeNombre !== "" || mensajeCorreo !== "" || mensajeTelefono !== "" ||
            mensajeServicio !== "" || mensajeFecha !== "" || mensajeHora !== "") {
            mostrarAlerta(alertaError, "revisar los campos marcados");
            return;
        }

        // sacar texto de la hora
        const servicio = selectServicio.value;
        const fecha = formatearFecha(inputFecha.value);
        const hora = selectHora.options[selectHora.selectedIndex].text;

        // revisar precio del servicio seleccionado y guardar cita
        let servEncontrado = (JSON.parse(localStorage.getItem("servicios")) || []).find(s => s.nombre === servicio);
        let precioCita = servEncontrado ? Number(servEncontrado.precio) : 5000;
        const citasGuardadas = JSON.parse(localStorage.getItem("citas")) || [];

        // revisar que no este ocupado el mismo servicio a la misma fecha y hora
        const yaExiste = citasGuardadas.some(c =>
            c.servicio === servicio &&
            c.fecha === fecha &&
            c.hora === hora &&
            c.estado === "Confirmada"
        );
        if (yaExiste) {
            mostrarAlerta(alertaError, "Ese servicio ya esta reservado en esa fecha y hora. Elegi otro horario.");
            return;
        }

        citasGuardadas.push({
            id: Date.now(),
            cliente: inputNombre.value.trim(),
            correo: inputCorreo.value.trim().toLowerCase(),
            servicio: servicio,
            fecha: fecha,
            hora: hora,
            precio: precioCita,
            estado: "Confirmada"
        });
        localStorage.setItem("citas", JSON.stringify(citasGuardadas));

        mostrarAlerta(alertaExito, `Cita reservada: ${servicio} el ${fecha} a las ${hora}.`);
        formulario.reset();
    });
}

// mantener sesion en el navbar del inicio
const usuarioActual = JSON.parse(localStorage.getItem("usuarioActual"));
if (usuarioActual && formulario) {
    const c = document.getElementById("correo");
    const t = document.getElementById("telefono");
    if (c) c.value = usuarioActual.correo || "";
    if (t) t.value = usuarioActual.telefono || "";
}
const linksNavbar = document.querySelector(".linksNavbar");
if (usuarioActual && linksNavbar) {
    linksNavbar.innerHTML = `
        <li><a href="#inicio">Inicio</a></li>
        <li><a href="#servicios">Servicios</a></li>
        <li><a href="#reservar">Reservar</a></li>
        <li><a href="#horarios">Horarios</a></li>
        <li><a href="mis-citas.html">Mis Citas</a></li>
        <li><a href="mi-cuenta.html">Mi Cuenta</a></li>
        <li><a href="#" id="btnSalir" class="btn btn-secondary btnNavbar">Cerrar sesion</a></li>
    `;
    const btnSalir = document.getElementById("btnSalir");
    if (btnSalir) {
        btnSalir.addEventListener("click", function(e) {
            e.preventDefault();
            localStorage.removeItem("usuarioActual");
            window.location.reload();
        });
    }
}
