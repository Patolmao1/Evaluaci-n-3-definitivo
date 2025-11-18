console.log("SCRIPT CARGADO ✔");

let datosOriginales = [];

const normalizacion = {
  // FNAF 1
  "fnaf 1": "fnaf 1",
  "fnaf1": "fnaf 1",
  "1": "fnaf 1",

  // FNAF 2
  "fnaf 2": "fnaf 2",
  "fnaf2": "fnaf 2",
  "2": "fnaf 2",

  // FNAF 3
  "fnaf 3": "fnaf 3",
  "fnaf3": "fnaf 3",
  "3": "fnaf 3",

  // FNAF 4
  "fnaf 4": "fnaf 4",
  "fnaf4": "fnaf 4",
  "4": "fnaf 4",

  // Sister Location
  "sister location": "fnaf sister location",
  "sisterlocation": "fnaf sister location",
  "sister": "fnaf sister location",
  "fnaf sister location": "fnaf sister location",
  "fnaf 5": "fnaf sister location",
  "fnaf5": "fnaf sister location",

  // Freddy Fazbear Pizzeria Simulator
  "freddy fazbear pizzeria simulator": "freddy fazbear pizzeria simulator",
  "pizzeria simulator": "freddy fazbear pizzeria simulator",
  "pizzeria": "freddy fazbear pizzeria simulator",
  "freddy fazbear pizzeria": "freddy fazbear pizzeria simulator",
  "freddy": "freddy fazbear pizzeria simulator",
  "simulator": "freddy fazbear pizzeria simulator",
  "fnaf 6": "freddy fazbear pizzeria simulator",
  "fnaf6": "freddy fazbear pizzeria simulator",
};

function mostrarCards(lista) {
  const contenedor = document.getElementById("cardsContainer");
  contenedor.innerHTML = "";

  lista.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="/img/${item.Animatronic_Image}" alt="${item.Animatronic_Name}" class="foto">
      <div class="card-body">
        <h5 class="card-title">${item.Animatronic_Name}</h5>
        <p class="card-text"><strong>Juego:</strong> ${item.Fnaf}</p>
      </div>
    `;

    contenedor.appendChild(card);
  });
}

function setMensaje(texto = "", tipo = "error") {
  const el = document.getElementById("mensaje");
  el.textContent = texto;

  if (texto === "") {
    el.style.display = "none";
  } else {
    el.style.display = "block";
    el.className = tipo === "error" ? "mensaje-error" : "mensaje-info";
  }
}




async function cargarDatos() {
  try {
    const res = await fetch("/api/datos");
    const datos = await res.json();

    datosOriginales = datos;
    mostrarCards(datosOriginales);
  } catch (error) {
    console.error("Error al cargar datos:", error);
    setMensaje("No se pudieron obtener los datos del servidor.");
  }
}





function filtrar() {
  const mensaje = document.getElementById("mensaje");
  mensaje.innerText = "";

  let termino = document.getElementById("buscador").value.trim().toLowerCase();

  // Si está vacío, mostrar todos
  if (termino === "") {
    mostrarCards(datosOriginales);
    return;
  }

  // Convertir según variante
  let clave = normalizacion[termino] || termino;

  // Filtrar por columna Fnaf
  let resultado = datosOriginales.filter(item =>
    item.Fnaf.toLowerCase() === clave
  );

  if (resultado.length === 0) {
    mensaje.innerText = "No se encontró ese juego o se escribió incorrectamente.";
  }

  mostrarCards(resultado);
}


document.getElementById("btnBuscar").addEventListener("click", filtrar);

document.getElementById("buscador").addEventListener("input", () => {
  if (document.getElementById("buscador").value.trim() === "") {
    mostrarCards(datosOriginales);
    document.getElementById("mensaje").innerText = "";
  }
});

// Ejecutar al cargar
cargarDatos();