const formRecuperar = document.getElementById("formRecuperar");
const inputCorreo = document.getElementById("correo");
const errorCorreo = document.getElementById("errorCorreo");
const alertaError = document.getElementById("alertaError");
const alertaExito = document.getElementById("alertaExito");

const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// revisar correo cuando escribe
inputCorreo.addEventListener("input", function() {
    if (errorCorreo.textContent != "") {
        let val = inputCorreo.value.trim();
        errorCorreo.textContent = val == "" ? "El correo es obligatorio." : (!formatoCorreo.test(val) ? "ingresa un correo valido" : "");
    }
    alertaError.classList.remove("mostrar");
    alertaExito.classList.remove("mostrar");
});

// revisar envio de recuperar clave
formRecuperar.addEventListener("submit", function(event) {
    event.preventDefault();
    alertaError.classList.remove("mostrar");
    alertaExito.classList.remove("mostrar");

    let correo = inputCorreo.value.trim();
    let msg = "";
    if (correo === "") {
        msg = "El correo es obligatorio.";
    } else if (!formatoCorreo.test(correo)) {
        msg = "ingresa un correo valido, por ejemplo correo@ejemplo.com";
    }

    errorCorreo.textContent = msg;
    if (msg != "") {
        alertaError.textContent = "revisar los campos marcados";
        alertaError.classList.add("mostrar");
        return;
    }

    alertaExito.textContent = "Si el correo esta registrado te enviamos el enlace para cambiar la clave";
    alertaExito.classList.add("mostrar");
    formRecuperar.reset();
});
