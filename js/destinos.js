function crearTarjetaDestino(destino) {
  const article = document.createElement("article");
  article.className =
    "bg-white rounded-lg shadow-md overflow-hidden transition-colors border-2 border-transparent";

  const img = document.createElement("img");
  img.src = destino.imagen;
  img.alt = "Foto de " + destino.nombre;
  img.className = "w-full h-48 object-cover";

  const contenido = document.createElement("div");
  contenido.className = "p-4";

  const titulo = document.createElement("h3");
  titulo.className = "text-xl font-bold text-blue-800 mb-2";
  titulo.textContent = destino.nombre;

  const descripcion = document.createElement("p");
  descripcion.className = "text-gray-600 mb-3";
  descripcion.textContent = destino.descripcion;

  const precio = document.createElement("p");
  precio.className = "text-lg font-semibold text-green-700 mb-3";
  precio.textContent = "Desde $" + destino.precioPorPersona.toLocaleString("es-AR") + " por persona";

  const boton = document.createElement("a");
  boton.href = "reserva.html?destino=" + destino.id;
  boton.textContent = "Reservar";
  boton.className =
    "inline-block bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800";

  contenido.appendChild(titulo);
  contenido.appendChild(descripcion);
  contenido.appendChild(precio);
  contenido.appendChild(boton);

  article.appendChild(img);
  article.appendChild(contenido);

  article.addEventListener("mouseover", function () {
    article.classList.add("border-blue-500", "shadow-xl");
  });

  article.addEventListener("mouseout", function () {
    article.classList.remove("border-blue-500", "shadow-xl");
  });

  return article;
}

function mostrarDestinos() {
  const contenedor = document.getElementById("listaDestinos");
  if (!contenedor) return;

  for (let i = 0; i < destinos.length; i++) {
    const tarjeta = crearTarjetaDestino(destinos[i]);
    contenedor.appendChild(tarjeta);
  }
}

document.addEventListener("DOMContentLoaded", mostrarDestinos);
