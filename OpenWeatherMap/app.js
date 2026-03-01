// Seleccionar elementos del HTML usando querySelector
const inputBox = document.querySelector('.search-bar input');       // Campo de entrada de texto
const searchBtn = document.querySelector('.search-bar button');    // Botón de búsqueda
const weatherIcon = document.querySelector('.weather-icon');      // Icono del clima
const weather = document.querySelector('.weather');               // Contenedor de resultados
const errorMessage = document.querySelector('.error');             // Contenedor de errores 

// Función asincrónica que obtiene el clima de una ciudad
async function changeWeatherIcon(city) {
    // Bloque try-catch para manejar errores
    try{
        // Clave API de OpenWeatherMap
    const apiKey = '72407bd955d00a0a3be8941d7dfb0fdf';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    // Realizar la solicitud a la API y esperar la respuesta
    const response = await fetch(apiUrl);

    // Verificar si la respuesta fue exitosa
    if (!response.ok) {
        throw new Error('ciudad no encontrada');
    }

    // Convertir la respuesta a formato JSON
    const data = await response.json();

    // Mostrar datos en la consola para depuración
    console.log(data);

    // Actualizar la interfaz con los datos obtenidos
    updateWeatherUI(data);

    // Capturar errores si la solicitud falla
    } catch(error) {
        console.error(error.message);
        // Ocultar resultados del clima
        weather.style.display = 'none';
        // Mostrar mensaje de error
        errorMessage.style.display = 'block';
    }
}

// Función que actualiza la interfaz con los datos del clima
function updateWeatherUI(data) {
    // Actualizar temperatura (redondeada al número entero más cercano)
    document.querySelector('.temp').innerHTML = `${Math.round(data.main.temp)}&deg;C`;
    // Actualizar nombre de la ciudad
    document.querySelector('.city').innerHTML = data.name;
    // Actualizar porcentaje de humedad
    document.querySelector('.humidity').innerHTML = `${data.main.humidity}%`;
    // Actualizar velocidad del viento (convertir de m/s a km/h)
    document.querySelector('.wind').innerHTML = `${(data.wind.speed * 3.6).toFixed(1)} km/h`

    // Objeto que mapea tipos de clima con iconos locales (no se está utilizando)
    const weatherIcons = {
        Clear: 'img/Clear.png',
        Snow: 'img/Snow.png',
        Rain: 'img/Rain.png',
        Clouds: 'img/Clouds.png',
    }

    // Establecer el icono del clima desde la API de OpenWeatherMap
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    // Mostrar los resultados del clima
    weather.style.display = 'block';
    // Ocultar el mensaje de error
    errorMessage.style.display = 'none';
}

// Agregar evento al botón de búsqueda para obtener el clima cuando se hace clic
searchBtn.addEventListener('click', () => {
    changeWeatherIcon(inputBox.value);
});

// Cuando la página carga, mostrar el clima de Medellín por defecto
window.onload = () => {
    changeWeatherIcon('Medellin');
}