// Obtener el elemento HTML donde se mostrarán las fotos
const gallery = document.getElementById("gallery");

// Función para cargar las fotos desde la API
async function loadPhotos() {
    try {
        // Traer 12 fotos de la API
        const response = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=20");
        const data = await response.json();

        // Recorrer cada foto y crear una tarjeta para mostrarla
        data.forEach(photo => {
            // Crear un div (contenedor)
            const card = document.createElement("div");
            card.classList.add("card");

            // Agregar la imagen, título e ID en el contenedor
            card.innerHTML = `
                <img src="${photo.thumbnailUrl}" alt="${photo.title}">
                <h3>${photo.title}</h3>
                <p>ID: ${photo.id}</p>
            `;

            // Agregar la tarjeta a la galería
            gallery.appendChild(card);
        });

    } catch (error) {
        // Si hay error, mostrarlo en la consola
        console.error("Error al obtener las fotos:", error);
    }
}

// Ejecutar la función para cargar las fotos
loadPhotos();