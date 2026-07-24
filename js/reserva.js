function cargarOpcionesDestinos() {
  const select = document.getElementById("destino");
  if (!select) return;

  for (let i = 0; i < destinos.length; i++) {
    const opcion = document.createElement("option");
    opcion.value = destinos[i].id;
    opcion.textContent =
      destinos[i].nombre +
      " ($" +
      destinos[i].precioPorPersona.toLocaleString("es-AR") +
      ")";
    select.appendChild(opcion);
  }

  const parametros = new URLSearchParams(window.location.search);
  const destinoUrl = parametros.get("destino");
  if (destinoUrl) {
    select.value = destinoUrl;
  }
}

function obtenerPrecioDestino(idDestino) {
  for (let i = 0; i < destinos.length; i++) {
    if (destinos[i].id === idDestino) {
      return destinos[i].precioPorPersona;
    }
  }
  return 0;
}

function calcularTotal() {
  const select = document.getElementById("destino");
  const cantidadPersonas = document.getElementById("personas");
  const seguroCheckbox = document.getElementById("seguro");
  const totalTexto = document.getElementById("totalCalculado");

  const precioPersona = obtenerPrecioDestino(select.value);
  const personas = parseInt(cantidadPersonas.value) || 0;

  let total = precioPersona * personas;

  if (seguroCheckbox.checked) {
    total = total + personas * 8000;
  }

  totalTexto.textContent = "Total estimado: $" + total.toLocaleString("es-AR");
}

function manejarAcompanantes() {
  const checkboxGrupo = document.getElementById("viajaEnGrupo");
  const inputAcompanantes = document.getElementById("acompanantes");

  if (checkboxGrupo.checked) {
    inputAcompanantes.disabled = false;
  } else {
    inputAcompanantes.disabled = true;
    inputAcompanantes.value = "";
  }
}

function validarNombre(nombre) {
  const patron = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
  return patron.test(nombre.trim()) && nombre.trim().length > 0;
}

function validarEmail(email) {
  const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return patron.test(email.trim());
}

function validarPersonas(valor) {
  const numero = Number(valor);
  return !isNaN(numero) && numero > 0;
}

function mostrarError(idError, mensaje) {
  const spanError = document.getElementById(idError);
  spanError.textContent = mensaje;
}

function validarFormulario() {
  let esValido = true;

  const nombre = document.getElementById("nombre").value;
  const email = document.getElementById("email").value;
  const personas = document.getElementById("personas").value;
  const destino = document.getElementById("destino").value;

  if (!validarNombre(nombre)) {
    mostrarError("errorNombre", "El nombre solo puede contener letras.");
    esValido = false;
  } else {
    mostrarError("errorNombre", "");
  }

  if (!validarEmail(email)) {
    mostrarError("errorEmail", "Ingrese un email válido.");
    esValido = false;
  } else {
    mostrarError("errorEmail", "");
  }

  if (!validarPersonas(personas)) {
    mostrarError(
      "errorPersonas",
      "Ingrese una cantidad de personas mayor a 0.",
    );
    esValido = false;
  } else {
    mostrarError("errorPersonas", "");
  }

  if (destino === "") {
    mostrarError("errorDestino", "Debe seleccionar un destino.");
    esValido = false;
  } else {
    mostrarError("errorDestino", "");
  }

  return esValido;
}

function guardarReserva(reserva) {
  localStorage.setItem("ultimaReserva", JSON.stringify(reserva));
}

function mostrarConfirmacion(reserva) {
  const contenedor = document.getElementById("confirmacionReserva");
  contenedor.textContent =
    "Reserva confirmada para " +
    reserva.nombre +
    ": " +
    reserva.destinoNombre +
    " - " +
    reserva.personas +
    " persona/s - Total: $" +
    reserva.total.toLocaleString("es-AR");
  contenedor.classList.remove("hidden");
}

function manejarEnvioFormulario(evento) {
  evento.preventDefault();

  if (!validarFormulario()) {
    return;
  }

  const select = document.getElementById("destino");
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const personas = parseInt(document.getElementById("personas").value);
  const seguro = document.getElementById("seguro").checked;

  const precioPersona = obtenerPrecioDestino(select.value);
  let total = precioPersona * personas;
  if (seguro) {
    total = total + personas * 8000;
  }

  const destinoSeleccionado = select.options[select.selectedIndex].textContent;

  const reserva = {
    nombre: nombre,
    email: email,
    destinoNombre: destinoSeleccionado,
    personas: personas,
    seguro: seguro,
    total: total,
  };

  guardarReserva(reserva);
  mostrarConfirmacion(reserva);
}

function mostrarUltimaReservaGuardada() {
  const datosGuardados = localStorage.getItem("ultimaReserva");
  if (datosGuardados) {
    const reserva = JSON.parse(datosGuardados);
    mostrarConfirmacion(reserva);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  cargarOpcionesDestinos();
  mostrarUltimaReservaGuardada();

  const formulario = document.getElementById("formularioReserva");
  formulario.addEventListener("submit", manejarEnvioFormulario);

  document.getElementById("destino").addEventListener("change", calcularTotal);
  document.getElementById("personas").addEventListener("input", calcularTotal);
  document.getElementById("seguro").addEventListener("change", calcularTotal);
  document
    .getElementById("viajaEnGrupo")
    .addEventListener("change", manejarAcompanantes);
});
