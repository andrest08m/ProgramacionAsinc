const listaPokemon = document.querySelector("#listaPokemon");
const botonesHeader = document.querySelectorAll(".btn-header");
const URL = "https://pokeapi.co/api/v2/pokemon/";
const CANTIDAD_POKEMON = 151; 

let todosPokemon = [];

// ===== FUNCIÓN PRINCIPAL: Cargar todos los Pokémon al inicio =====
async function cargarTodosPokemon() {
    try {
        // Hacemos un loop de 1 a 151 para obtener cada Pokémon
        for (let i = 1; i <= CANTIDAD_POKEMON; i++) {
            const response = await fetch(URL + i);
            const data = await response.json();
            todosPokemon.push(data); // Guardamos en el array principal
        }
        // Una vez cargados todos, los mostramos
        mostrarPokemones(todosPokemon);
    } catch (error) {
        console.error("Error al cargar los Pokémon:", error);
    }
}

// ===== FUNCIÓN: Mostrar Pokémon en pantalla =====
function mostrarPokemones(listaPoke) {
    // Limpiamos la lista anterior
    listaPokemon.innerHTML = "";
    
    // Por cada Pokémon en la lista, creamos su tarjeta
    listaPoke.forEach(poke => {
        const div = crearTarjetaPokemon(poke);
        listaPokemon.append(div);
    });
}

// ===== FUNCIÓN: Crear la tarjeta de cada Pokémon =====
function crearTarjetaPokemon(poke) {
    // Obtener los tipos de Pokémon y formatearlos
    let tipos = poke.types.map((type) => `<p class="${type.type.name} tipo">${type.type.name}</p>`);
    tipos = tipos.join('');

    // Formatear el ID para que siempre tenga 3 dígitos (001, 025, 151, etc)
    let pokeId = String(poke.id).padStart(3, '0');

    // Crear elemento div para la tarjeta
    const div = document.createElement("div");
    div.classList.add("pokemon");
    
    // Rellenar con HTML (imagen, nombre, tipos, altura, peso)
    div.innerHTML = `
        <p class="pokemon-id-back">#${pokeId}</p>
        <div class="pokemon-imagen">
            <img src="${poke.sprites.other["official-artwork"].front_default}" alt="${poke.name}">
        </div>
        <div class="pokemon-info">
            <div class="nombre-contenedor">
                <p class="pokemon-id">#${pokeId}</p>
                <h2 class="pokemon-nombre">${poke.name}</h2>
            </div>
            <div class="pokemon-tipos">
                ${tipos}
            </div>
            <div class="pokemon-stats">
                <p class="stat">${poke.height}m</p>
                <p class="stat">${poke.weight}kg</p>
            </div>
        </div>
    `;
    return div;
}

// ===== EVENTOS: Agregar clickeadores a los botones de filtro =====
botonesHeader.forEach(boton => {
    boton.addEventListener("click", (event) => {
        const botonId = event.currentTarget.id;
        
        // Filtrar Pokémon según el botón presionado
        if (botonId === "ver-todos") {
            // Si es "Ver todos", mostrar todos sin filtro
            mostrarPokemones(todosPokemon);
        } else {
            // Si es un tipo específico (fire, water, etc), filtrar
            const pokemonFiltrados = todosPokemon.filter(poke => {
                const tipos = poke.types.map(type => type.type.name);
                return tipos.includes(botonId);
            });
            mostrarPokemones(pokemonFiltrados);
        }
    });
});

// ===== INICIAR: Cargar los Pokémon cuando carga la página =====
cargarTodosPokemon();