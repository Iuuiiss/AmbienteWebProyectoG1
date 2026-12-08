// agarrar campos del registro
const formRegistro = document.getElementById("formRegistro");
const inputNombre = document.getElementById("nombre");
const inputCorreo = document.getElementById("correo");
const inputTelefono = document.getElementById("telefono");
const inputContrasena = document.getElementById("contrasena");
const inputConfirmarContrasena = document.getElementById("confirmarContrasena");

const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorTelefono = document.getElementById("errorTelefono");
const errorContrasena = document.getElementById("errorContrasena");
const errorConfirmarContrasena = document.getElementById("errorConfirmarContrasena");
const alertaError = document.getElementById("alertaError");
const alertaExito = document.getElementById("alertaExito");

const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const formatoTelefono = /^\d{4}-?\d{4}$/;

// revisar los campos uno por uno
function validarNombre() {
    let n = inputNombre.value.trim();
    if (n == "") return "el nombre es obligatorio";
    if (n.length < 3) return "El nombre debe tener al menos 3 letras";
    return "";
}

function validarCorreo() {
    let c = inputCorreo.value.trim();
    if (c == "") return "El correo es obligatorio.";
    if (!formatoCorreo.test(c)) return "ingresa un correo valido, por ejemplo correo@ejemplo.com.";
    return "";
}

function validarTelefono() {
    let t = inputTelefono.value.trim();
    if (t == "") return "El telefono es obligatorio.";
    if (!formatoTelefono.test(t)) return "ingresa un telefono de 8 digitos ej: 8888-8888";
    return "";
}

function validarContrasena() {
    let pass = inputContrasena.value;
    if (pass == "") return "La contrasena es obligatoria.";
    if (pass.length < 8) return "Minimo 8 caracteres";
    if (!/[a-zA-Z]/.test(pass) || !/\d/.test(pass)) return "Debe llevar al menos una letra y un numero";
    return "";
}

function validarConfirmar() {
    let conf = inputConfirmarContrasena.value;
    if (conf == "") return "confirma tu contrasena";
    if (conf !== inputContrasena.value) return "Las contrasenas no coinciden";
    return "";
}

function esconderMensajes() {
    alertaError.classList.remove("mostrar");
    alertaExito.classList.remove("mostrar");
}

// revisar errores al escribir
inputNombre.addEventListener("input", () => {
    if (errorNombre.textContent != "") errorNombre.textContent = validarNombre();
    esconderMensajes();
});
inputCorreo.addEventListener("input", () => {
    if (errorCorreo.textContent != "") errorCorreo.textContent = validarCorreo();
    esconderMensajes();
});
inputTelefono.addEventListener("input", () => {
    if (errorTelefono.textContent != "") errorTelefono.textContent = validarTelefono();
    esconderMensajes();
});
inputContrasena.addEventListener("input", () => {
    if (errorContrasena.textContent != "") errorContrasena.textContent = validarContrasena();
    if (errorConfirmarContrasena.textContent != "") errorConfirmarContrasena.textContent = validarConfirmar();
    esconderMensajes();
});
inputConfirmarContrasena.addEventListener("input", () => {
    if (errorConfirmarContrasena.textContent != "") errorConfirmarContrasena.textContent = validarConfirmar();
    esconderMensajes();
});

// guardar cuenta al enviar
formRegistro.addEventListener("submit", function(event) {
    event.preventDefault();
    esconderMensajes();

    let e1 = validarNombre();
    let e2 = validarCorreo();
    let e3 = validarTelefono();
    let e4 = validarContrasena();
    let e5 = validarConfirmar();

    errorNombre.textContent = e1;
    errorCorreo.textContent = e2;
    errorTelefono.textContent = e3;
    errorContrasena.textContent = e4;
    errorConfirmarContrasena.textContent = e5;

    if (e1 != "" || e2 != "" || e3 != "" || e4 != "" || e5 != "") {
        alertaError.textContent = "revisar los campos marcados";
        alertaError.classList.add("mostrar");
        return;
    }

    let lista = JSON.parse(localStorage.getItem("usuarios")) || [];
    let correoNuevo = inputCorreo.value.trim().toLowerCase();

    if (lista.some(u => u.correo === correoNuevo)) {
        alertaError.textContent = "ese correo ya esta registrado";
        alertaError.classList.add("mostrar");
        return;
    }

    lista.push({
        id: Date.now(),
        nombre: inputNombre.value.trim(),
        correo: correoNuevo,
        telefono: inputTelefono.value.trim(),
        contrasena: inputContrasena.value,
        activo: true
    });
    localStorage.setItem("usuarios", JSON.stringify(lista));

    alertaExito.textContent = "Cuenta creada con exito";
    alertaExito.classList.add("mostrar");
    formRegistro.reset();
    setTimeout(function() {
        window.location.href = "login.html";
    }, 800);
});
