
// Obtiene los parámetros de la URL (por ejemplo, ?id=123)
const params = new URLSearchParams(window.location.search);
// Extrae el id del planeta desde la URL
const id = params.get("id");


// Selecciona el elemento donde se mostrará el detalle del planeta
const detalle = document.getElementById("detalle");


// Realiza una petición a la API para obtener los datos del planeta por su id
fetch(`https://dragonball-api.com/api/planets/${id}`)
  .then(res => res.json()) // Convierte la respuesta en formato JSON
  .then(p => {
    // Inserta el detalle del planeta en el HTML
    // Muestra el nombre, imagen, descripción y estado (destruido o activo)
    detalle.innerHTML = `
      <h1>${p.name}</h1>
      <img src="${p.image}" alt="${p.name}" style="max-width:400px">
      <p>${p.description}</p>
      <p><b>Estado:</b> ${p.isDestroyed ? "💥 Destruido" : "🟢 Activo"}</p>
    `;
  })
  // Si ocurre un error en la petición, lo muestra en la consola
  .catch(err => console.error("Error:", err));
