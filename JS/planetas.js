
// Selecciona el elemento con id "grid" donde se mostrarán las tarjetas de los planetas
const grid = document.getElementById("grid");


// Realiza una petición a la API de Dragon Ball para obtener los 20 planetas
fetch("https://dragonball-api.com/api/planets?limit=20")
  .then(res => res.json()) // Convierte la respuesta en formato JSON
  .then(data => {
    // Extrae el arreglo de planetas de la respuesta
    const planetas = data.items;

    // Recorre cada planeta y crea una tarjeta para mostrarlo en la página
    planetas.forEach(p => {
      // Crea un elemento div para la tarjeta
      const card = document.createElement("div");
      card.classList.add("card"); // Le agrega la clase "card" para estilos

      // Agrega el contenido HTML de la tarjeta, incluyendo imagen, nombre y enlace al detalle
      // La imagen es clickeable y lleva a la página de detalle del planeta

      card.innerHTML = `
        <img src="${p.image}" alt="${p.name}" onclick="location.href='detalle.html?id=${p.id}'">
        <h2>${p.name}</h2>
        <a href="detalle.html?id=${p.id}">Ver detalle</a>
      `;

      // Añade la tarjeta al grid principal
      grid.appendChild(card);
    });
  })
  // Si ocurre un error en la petición, lo muestra en la consola
  .catch(err => console.error("Error:", err));
