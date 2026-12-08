// agarrar los campos del login
const formLogin = document.getElementById("formLogin");
const inputCorreo = document.getElementById("correo");
const inputContrasena = document.getElementById("contrasena");
const errorCorreo = document.getElementById("errorCorreo");
const errorContrasena = document.getElementById("errorContrasena");
const alertaError = document.getElementById("alertaError");
const alertaExito = document.getElementById("alertaExito");

const regexMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function limpiarAvisos() {
    alertaError.classList.remove("mostrar");
    alertaExito.classList.remove("mostrar");
}

function verAlerta(caja, texto) {
    caja.textContent = texto;
    caja.classList.add("mostrar");
}

// revisar correo
function checarCorreo() {
    let c = inputCorreo.value.trim();
    if (c == "") return "el correo es obligatorio";
    if (!regexMail.test(c)) return "ingresa un correo valido por ejemplo correo@ejemplo.com";
    return "";
}

// revisar clave
function checarClave() {
    let p = inputContrasena.value;
    if (p == "") return "La contrasena es obligatorio.";
    if (p.length < 8) return "Minimo 8 caracteres en la clave";
    return "";
}

inputCorreo.addEventListener("input", function() {
    if (errorCorreo.textContent != "") errorCorreo.textContent = checarCorreo();
    limpiarAvisos();
});

inputContrasena.addEventListener("input", function() {
    if (errorContrasena.textContent != "") errorContrasena.textContent = checarClave();
    limpiarAvisos();
});

// revisar datos al enviar
formLogin.addEventListener("submit", function(e) {
    e.preventDefault();
    limpiarAvisos();

    let err1 = checarCorreo();
    let err2 = checarClave();
    errorCorreo.textContent = err1;
    errorContrasena.textContent = err2;

    if (err1 != "" || err2 != "") {
        verAlerta(alertaError, "revisar los campos marcados");
        return;
    }

    const correo = inputCorreo.value.trim().toLowerCase();
    const pass = inputContrasena.value;

    // revisar si entra el admin
    if (correo === "admin@turnofacil.com" && pass === "admin1234") {
        verAlerta(alertaExito, "Inicio de sesion exitoso");
        setTimeout(function() {
            window.location.href = "admin.html";
        }, 600);
        return;
    }

    // cargar usuario de ejemplo si no hay nada guardado
    if (!localStorage.getItem("usuarios")) {
        localStorage.setItem("usuarios", JSON.stringify([
            { id: 1, nombre: "Monse", correo: "monse@correo.com", telefono: "8888-8888", contrasena: "monse1234", activo: true }
        ]));
    }

    let lista = JSON.parse(localStorage.getItem("usuarios")) || [];
    let usuario = lista.find(u => u.correo === correo && u.contrasena === pass);

    if (!usuario) {
        verAlerta(alertaError, "Correo o contrasena incorrectos. registrate primero");
        return;
    }

    localStorage.setItem("usuarioActual", JSON.stringify(usuario));
    verAlerta(alertaExito, "Inicio de sesion exitoso");
    setTimeout(function() {
        window.location.href = "mis-citas.html";
    }, 600);
});
