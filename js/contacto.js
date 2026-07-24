function validarNombreContacto(nombre) {
  const patron = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
  return patron.test(nombre.trim()) && nombre.trim().length > 0;
}

function validarEmailContacto(email) {
  const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return patron.test(email.trim());
}

function validarTelefono(telefono) {
  const patron = /^[0-9]+$/;
  return patron.test(telefono.trim());
}

function mostrarErrorContacto(idError, mensaje) {
  document.getElementById(idError).textContent = mensaje;
}

function validarFormularioContacto() {
  let esValido = true;

  const nombre = document.getElementById("nombreContacto").value;
  const email = document.getElementById("emailContacto").value;
  const telefono = document.getElementById("telefonoContacto").value;
  const mensaje = document.getElementById("mensajeContacto").value;

  if (!validarNombreContacto(nombre)) {
    mostrarErrorContacto(
      "errorNombreContacto",
      "El nombre solo puede contener letras.",
    );
    esValido = false;
  } else {
    mostrarErrorContacto("errorNombreContacto", "");
  }

  if (!validarEmailContacto(email)) {
    mostrarErrorContacto("errorEmailContacto", "Ingrese un email válido.");
    esValido = false;
  } else {
    mostrarErrorContacto("errorEmailContacto", "");
  }

  if (!validarTelefono(telefono)) {
    mostrarErrorContacto(
      "errorTelefonoContacto",
      "El teléfono solo puede contener números.",
    );
    esValido = false;
  } else {
    mostrarErrorContacto("errorTelefonoContacto", "");
  }

  if (mensaje.trim().length === 0) {
    mostrarErrorContacto(
      "errorMensajeContacto",
      "El mensaje no puede estar vacío.",
    );
    esValido = false;
  } else {
    mostrarErrorContacto("errorMensajeContacto", "");
  }

  return esValido;
}

function manejarEnvioContacto(evento) {
  evento.preventDefault();

  if (!validarFormularioContacto()) {
    return;
  }

  const confirmacion = document.getElementById("confirmacionContacto");
  confirmacion.textContent =
    "¡Gracias por contactarnos! Te responderemos a la brevedad.";
  confirmacion.classList.remove("hidden");

  document.getElementById("formularioContacto").reset();
}

document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById("formularioContacto");
  formulario.addEventListener("submit", manejarEnvioContacto);
});
