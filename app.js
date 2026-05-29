// El navegador busca "inventarioGacha". Si existe, lo infla (parse). Si no existe, crea una lista vacía [].
let miInventario = JSON.parse(localStorage.getItem("inventarioGacha")) || [];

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
let InventarioVisual = document.getElementById("inventario-visual");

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

// Esta función envasa al vacío nuestra mochila y la guarda en la Memory Card
function guardarPartida() {
    localStorage.setItem("inventarioGacha", JSON.stringify(miInventario));
    actualizarBoveda();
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
        miInventario.push(personajeGanado); // Lo metemos en la mochila
        guardarPartida(); // Guardamos el progreso en el navegador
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
            
            miInventario.push(personajeGanado); // Lo metemos en la mochila
            guardarPartida(); // Guardamos el progreso en el navegador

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

function actualizarBoveda() {
    // 1. Limpiamos la bóveda para no dibujar personajes duplicados
    InventarioVisual.innerHTML = "";

    // 2. Recorremos todos los personajes guardados en la mochila
    for (let i = 0; i < miInventario.length; i++) {
        let personaje = miInventario[i];
        let rareza = "R"; // Asumimos que es R por defecto

        // El escáner: ¿Está en la lista SSR? ¿O en la SR?
        if (personajesSSR.includes(personaje)) {
            rareza = "SSR";
        } else if (personajesSR.includes(personaje)) {
            rareza = "SR";
        }

        // 3. Fabricamos la carta idéntica a las de tu CSS
        let nuevaCarta = document.createElement("div");
        nuevaCarta.classList.add("carta");

        if (rareza === "SSR") { nuevaCarta.classList.add("rareza-ssr"); }
        else if (rareza === "SR") { nuevaCarta.classList.add("rareza-sr"); }
        else { nuevaCarta.classList.add("rareza-r"); }

        nuevaCarta.innerText = personaje;
        
        // 4. Mandamos la carta a la Bóveda visual
        InventarioVisual.appendChild(nuevaCarta);
    }
}

actualizarBoveda();

// 1. Agarramos el botón rojo
let BotonResetear = document.getElementById("btn-resetear");

// 2. Le decimos que vigile el clic
BotonResetear.addEventListener("click", iniciarAutodestruccion);

// 3. La función que aniquila los datos
function iniciarAutodestruccion() {
    // El navegador frena todo y le pregunta al usuario qué quiere hacer
    let confirmacion = confirm("¡Alerta táctica! ¿Estás seguro de que querés borrar toda la Bóveda? ¡Esta acción no se puede deshacer!");
    
    // Si el usuario apretó "Aceptar", la variable es true
    if (confirmacion === true) {
        // 1. Sacamos la caja del navegador (Memory Card)
        localStorage.removeItem("inventarioGacha");
        
        // 2. Vaciamos nuestra mochila en el código
        miInventario = [];
        
        // 3. Le decimos a la pantalla que se actualice (ahora estará vacía)
        actualizarBoveda();
        
        // Confirmamos el éxito de la misión
        alert("Bóveda formateada con éxito. ¡Listo para un nuevo comienzo, Comandante!");
    }
    // Si apretó "Cancelar", no hacemos absolutamente nada. El código termina acá.
}