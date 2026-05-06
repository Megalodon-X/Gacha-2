let cristalesDisponibles = 9000;
// La lista de personajes de relleno
let personajesR = ["Soldado Genérico", "Robot de Limpieza", "Mascota Perdida", "Guardia Novato"];

// La lista de personajes buenos
let personajesSR = ["Neon", "Delta", "Mihara", "Belerta"];

// La lista de los personajes GOD (¡Acá ponemos a los pesos pesados!)
let personajesSSR = ["Rice Shower", "Anis", "Sora", "Riku", "Modernia"];

let Cristales = document.getElementById("cristales");
let MensajeSistema = document.getElementById("mensaje-sistema");
let BotonTirar1 = document.getElementById("btn-tirar-1");
let BotonTirar10 = document.getElementById("btn-tirar-10");
let Resultados = document.getElementById("pantalla-resultados");
let Recargar = document.getElementById("btn-recargar");

Cristales.innerText = cristalesDisponibles;

// Motor RNG: Elige un elemento al azar de cualquier lista que le pasemos
function obtenerPersonajeRandom(lista) {
    // 1. Math.random() inventa un número con coma entre 0 y 1.
    // 2. Lo multiplicamos por el tamaño de la lista (lista.length).
    // 3. Math.floor() le corta los decimales para que sea un número entero (0, 1, 2, etc).
    let numeroGanador = Math.floor(Math.random() * lista.length);
    
    // Devolvemos al personaje que estaba en ese número de vagón
    return lista[numeroGanador];
}

BotonTirar1.addEventListener("click", tiradaUnica);

function tiradaUnica() {
    if (cristalesDisponibles < 300) {
        MensajeSistema.innerText = "¡No tienes cristales suficientes!";
        return;
    }
    else {
        cristalesDisponibles = cristalesDisponibles - 300;
        Cristales.innerText = cristalesDisponibles;
        MensajeSistema.innerText = "¡Reclutamiento en proceso...!";
        Resultados.innerHTML = "";
        let probabilidad = Math.floor(Math.random() * 100) + 1;
        let personajeGanado;
        let rareza;
        if (probabilidad <= 4) {
            personajeGanado = obtenerPersonajeRandom(personajesSSR);
            rareza = "SSR";
        }
        else if (probabilidad <= 30) {
            personajeGanado = obtenerPersonajeRandom(personajesSR);
            rareza = "SR";
        }
        else {
            personajeGanado = obtenerPersonajeRandom(personajesR);
            rareza = "R";
        }
        MensajeSistema.innerText = "¡Conseguiste un " + rareza + ": " + personajeGanado + "!";
        let nuevaCarta = document.createElement("div");
        nuevaCarta.classList.add("carta");
        if (rareza === "SSR") { nuevaCarta.classList.add("rareza-ssr"); }
        else if (rareza === "SR") {nuevaCarta.classList.add("rareza-sr"); }
        else { nuevaCarta.classList.add("rareza-r"); }
        nuevaCarta.innerText = personajeGanado;
        Resultados.appendChild(nuevaCarta);
    }
}

BotonTirar10.addEventListener("click", tiradaMultiple);

function tiradaMultiple() {
    if (cristalesDisponibles < 3000) {
        MensajeSistema.innerText = "No hay saldo suficiente";
        return;
    }
    else {
        cristalesDisponibles = cristalesDisponibles - 3000
        Cristales.innerText = cristalesDisponibles;
        MensajeSistema.innerText = "¡Reclutamiento Múltiple en proceso....!";
        Resultados.innerHTML = "";
        for (let vuelta = 0; vuelta < 10; vuelta++) {
            let probabilidad = Math.floor(Math.random() * 100) + 1;
            let personajeGanado;
            let rareza;
            if (probabilidad <= 4) {
                personajeGanado = obtenerPersonajeRandom(personajesSSR);
                rareza = "SSR";
            }
            else if (probabilidad <= 30) {
                personajeGanado = obtenerPersonajeRandom(personajesSR);
                rareza = "SR";
            }
            else {
                personajeGanado = obtenerPersonajeRandom(personajesR);
                rareza = "R";
            }
            
            let nuevaCarta = document.createElement("div");
            nuevaCarta.classList.add("carta");
            if (rareza === "SSR") { nuevaCarta.classList.add("rareza-ssr"); }
            else if (rareza === "SR") {nuevaCarta.classList.add("rareza-sr"); }
            else { nuevaCarta.classList.add("rareza-r"); }
            nuevaCarta.innerText = personajeGanado;
            Resultados.appendChild(nuevaCarta);
        }
    }
}

Recargar.addEventListener("click", recargarCristales);

function recargarCristales() {
    cristalesDisponibles = cristalesDisponibles + 3000;
    Cristales.innerText = cristalesDisponibles;
    MensajeSistema.innerText = "¡Tarjeta aprobada! +3000 Cristales.";
}