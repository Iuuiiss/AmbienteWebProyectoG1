// cargar datos del usuario logueado
const usuarioActual = JSON.parse(localStorage.getItem("usuarioActual"));
if (usuarioActual) {
    const pNombre = document.getElementById("perfilNombre");
    const pCorreo = document.getElementById("perfilCorreo");
    const pTel = document.getElementById("perfilTelefono");
    if (pNombre) pNombre.textContent = usuarioActual.nombre || "";
    if (pCorreo) pCorreo.textContent = usuarioActual.correo || "";
    if (pTel) pTel.textContent = usuarioActual.telefono || "";
}

const formCambiarContrasena = document.getElementById("formCambiarContrasena");
const inputContrasenaActual = document.getElementById("contrasenaActual");
const inputNuevaContrasena = document.getElementById("nuevaContrasena");
const inputConfirmarNuevaContrasena = document.getElementById("confirmarNuevaContrasena");
const errorContrasenaActual = document.getElementById("errorContrasenaActual");
const errorNuevaContrasena = document.getElementById("errorNuevaContrasena");
const errorConfirmarNuevaContrasena = document.getElementById("errorConfirmarNuevaContrasena");
const alertaError = document.getElementById("alertaError");
const alertaExito = document.getElementById("alertaExito");

function quitarAlertas() {
    alertaError.classList.remove("mostrar");
    alertaExito.classList.remove("mostrar");
}

// revisar clave actual
function revisarActual() {
    if (inputContrasenaActual.value == "") return "la contrasena actual es obligatoria";
    if (usuarioActual && inputContrasenaActual.value !== usuarioActual.contrasena) {
        return "La contrasena actual no coincide";
    }
    return "";
}

// revisar nueva clave
function revisarNueva() {
    let nueva = inputNuevaContrasena.value;
    if (nueva == "") return "La nueva contrasena es obligatoria.";
    if (nueva.length < 8) return "Debe tener al menos 8 caracteres";
    if (!/[a-zA-Z]/.test(nueva) || !/\d/.test(nueva)) return "Ocupa al menos una letra y un numero";
    if (nueva === inputContrasenaActual.value) return "La nueva contrasena debe ser distinta a la actual";
    return "";
}

// revisar confirmacion de clave
function revisarConfirmacion() {
    let conf = inputConfirmarNuevaContrasena.value;
    if (conf == "") return "confirma tu nueva contrasena";
    if (conf !== inputNuevaContrasena.value) return "Las contrasenas no coinciden";
    return "";
}

inputContrasenaActual.addEventListener("input", function() {
    if (errorContrasenaActual.textContent != "") errorContrasenaActual.textContent = revisarActual();
    if (errorNuevaContrasena.textContent != "") errorNuevaContrasena.textContent = revisarNueva();
    quitarAlertas();
});

inputNuevaContrasena.addEventListener("input", function() {
    if (errorNuevaContrasena.textContent != "") errorNuevaContrasena.textContent = revisarNueva();
    if (errorConfirmarNuevaContrasena.textContent != "") errorConfirmarNuevaContrasena.textContent = revisarConfirmacion();
    quitarAlertas();
});

inputConfirmarNuevaContrasena.addEventListener("input", function() {
    if (errorConfirmarNuevaContrasena.textContent != "") errorConfirmarNuevaContrasena.textContent = revisarConfirmacion();
    quitarAlertas();
});

// guardar cambios de contrasena en localStorage
formCambiarContrasena.addEventListener("submit", function(e) {
    e.preventDefault();
    quitarAlertas();

    let err1 = revisarActual();
    let err2 = revisarNueva();
    let err3 = revisarConfirmacion();

    errorContrasenaActual.textContent = err1;
    errorNuevaContrasena.textContent = err2;
    errorConfirmarNuevaContrasena.textContent = err3;

    if (err1 != "" || err2 != "" || err3 != "") {
        alertaError.textContent = "revisar los campos marcados";
        alertaError.classList.add("mostrar");
        return;
    }

    if (usuarioActual) {
        usuarioActual.contrasena = inputNuevaContrasena.value;
        localStorage.setItem("usuarioActual", JSON.stringify(usuarioActual));
        let lista = JSON.parse(localStorage.getItem("usuarios")) || [];
        let idx = lista.findIndex(u => u.correo === usuarioActual.correo);
        if (idx !== -1) {
            lista[idx].contrasena = inputNuevaContrasena.value;
            localStorage.setItem("usuarios", JSON.stringify(lista));
        }
    }

    alertaExito.textContent = "Contrasena actualizada con exito";
    alertaExito.classList.add("mostrar");
    formCambiarContrasena.reset();
});
