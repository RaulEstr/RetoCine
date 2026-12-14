// Importo las funciones que voy a utilizar 
import { obtenerPeliculasConSesiones } from "./peticiones.js";

// TODO: la imagen, que todavia esta con el placeholder
// TODO: hacer que los filtros sean dependientes del dia
// TODO: añadir el evento al boton que redirija a la pagina de reserva

// Referencias a los elementos de la página
let contenedor = document.getElementById("contenedor");
let contenedorPeliculas = document.getElementById("peliculas");
let filtroFecha = document.getElementById("filtro-fecha");
let fechaAnterior = document.getElementById("filtro-anterior");
let fechaSiguiente = document.getElementById("filtro-siguiente");
let filtroGenero = document.getElementById("filtro-generos");
let filtroIdiomas = document.getElementById("filtro-idiomas");
let filtroDuracion = document.getElementById("filtro-duracion");
let filtroDuracionSel = document.getElementById("filtro-duracion-sel");
let filtroDuracionMin = document.getElementById("filtro-duracion-min");
let filtroDuracionMax = document.getElementById("filtro-duracion-max");

// Referencias de los filtros móviles (Toda la parte de sincronizar los filtros la ha hecho la IA)
let filtroFechaMobile = document.getElementById("filtro-fecha-mobile");
let fechaAnteriorMobile = document.getElementById("filtro-anterior-mobile");
let fechaSiguienteMobile = document.getElementById("filtro-siguiente-mobile");
let filtroGeneroMobile = document.getElementById("filtro-generos-mobile");
let filtroIdiomasMobile = document.getElementById("filtro-idiomas-mobile");
let filtroDuracionMobile = document.getElementById("filtro-duracion-mobile");
let filtroDuracionSelMobile = document.getElementById("filtro-duracion-sel-mobile");
let filtroDuracionMinMobile = document.getElementById("filtro-duracion-min-mobile");
let filtroDuracionMaxMobile = document.getElementById("filtro-duracion-max-mobile");

// Datos de los filtros a coger
let duracionMin = Number.MAX_VALUE;
let duracionMax = Number.MIN_VALUE;
let duracionSeleccionada = 0;
let generos = new Set();
let generoSeleccinado = "Todas";
let idiomas = new Set();
let idiomasSeleccionados = [];
let fechas = new Set();
let arrFechas = [];
let iFecha = 0;

// Array de las peliculas a mostrar dependiendo de los filtros
let peliculasMostrar = [];

// Cojo las peliculas de la API, controlando que se conecte
let peliculas = [];
let errorAPI = false;

try {
    peliculas = await obtenerPeliculasConSesiones();
} catch (error) {
    console.error("Error al obtener las películas:", error);
    errorAPI = true;
}

// Funcion que carga los filtros
async function cargarFiltros() {
    if (errorAPI) {
        return;
    }
    // Recorro las peliculas para conseguir las duraciones y los generos
    for(let pelicula of peliculas) {

        // Solo voy a añadir a los filtros los datos de peliculas activas
        if(pelicula.activa == true) {
            if(pelicula.duracion < duracionMin) {
                duracionMin = pelicula.duracion;
            }
            if(pelicula.duracion > duracionMax) {
                duracionMax = pelicula.duracion;
            }
            generos.add(pelicula.genero);

            // Recorro las sesiones para conseguir los idiomas y las fechas
            for(let sesion of pelicula.sesiones) {
                idiomas.add(sesion.idioma);
                let fechaHora = new Date(sesion.fecha_hora_inicio);
                let fecha = fechaHora.getDate() + "/" + (fechaHora.getMonth() + 1) + "/" + fechaHora.getFullYear();
                fechas.add(fecha);
            }
        }
    }
    duracionSeleccionada = duracionMax;
    filtroDuracionSel.textContent = duracionSeleccionada;

    // Guardo las fechas en un array y las ordeno
    arrFechas = Array.from(fechas);
    arrFechas.sort((a, b) => {
    let [diaA, mesA, anioA] = a.split("/").map(Number);
    let [diaB, mesB, anioB] = b.split("/").map(Number);

    return new Date(anioA, mesA - 1, diaA) -
           new Date(anioB, mesB - 1, diaB);
    });
    filtroFecha.textContent = arrFechas[iFecha];

    // Creo las opciones de género en ambos selects
    filtroGenero.innerHTML = "";
    filtroGeneroMobile.innerHTML = "";

    let optionTodas = document.createElement("option");
    optionTodas.textContent = "Todas";
    optionTodas.value = "Todas";

    filtroGenero.appendChild(optionTodas.cloneNode(true));
    filtroGeneroMobile.appendChild(optionTodas);

    generos.forEach(genero => {
        let option = document.createElement("option");
        option.textContent = genero;
        option.value = genero;

        filtroGenero.appendChild(option.cloneNode(true));
        filtroGeneroMobile.appendChild(option);
    });

    // Creo los checkboxes de idiomas en ambos menús
    filtroIdiomas.innerHTML = "";
    filtroIdiomasMobile.innerHTML = "";

    idiomasSeleccionados = Array.from(idiomas);

    idiomas.forEach(idioma => {
        // Creo el checkbox de escritorio
        let input = document.createElement("input");
        input.classList.add("form-check-input");
        input.type = "checkbox";
        input.id = "idioma-" + idioma;
        input.checked = true;
        input.value = idioma;

        let label = document.createElement("label");
        label.classList.add("form-check-label");
        label.htmlFor = input.id;
        label.textContent = idioma;

        filtroIdiomas.appendChild(input);
        filtroIdiomas.appendChild(label);
        filtroIdiomas.appendChild(document.createElement("br"));

        // Creo el checkbox móvil
        let inputMobile = document.createElement("input");
        inputMobile.classList.add("form-check-input");
        inputMobile.type = "checkbox";
        inputMobile.id = "idioma-mobile-" + idioma;
        inputMobile.checked = true;
        inputMobile.value = idioma;

        let labelMobile = document.createElement("label");
        labelMobile.classList.add("form-check-label");
        labelMobile.htmlFor = inputMobile.id;
        labelMobile.textContent = idioma;

        filtroIdiomasMobile.appendChild(inputMobile);
        filtroIdiomasMobile.appendChild(labelMobile);
        filtroIdiomasMobile.appendChild(document.createElement("br"));
    });

    filtroDuracion.setAttribute("min", duracionMin);
    filtroDuracion.setAttribute("max", duracionMax);
    filtroDuracion.setAttribute("value", duracionMax);
    filtroDuracionMin.textContent = duracionMin;
    filtroDuracionMax.textContent = duracionMax;

    // Configuro también el range móvil
    filtroDuracionMobile.min = duracionMin;
    filtroDuracionMobile.max = duracionMax;
    filtroDuracionMobile.value = duracionMax;

    filtroDuracionMinMobile.textContent = duracionMin;
    filtroDuracionMaxMobile.textContent = duracionMax;

    // Sincronizo los filtros inicialmente
    sincronizarFiltros();
}

// Funcion mete en el array de peliculas a mostrar las peliculas que cumplan con los filtros
async function cargarPeliculas() {
    // Vacio el array de peliculas a mostrar
    peliculasMostrar = [];

    // Recorro las peliculas
    for(let pelicula of peliculas) {

        // Primero compruebo que la pelicula este activa
        if(pelicula.activa == true) {

            // Luego miro que la duracion este debajo de la duracion maxima seleccionada
            if(pelicula.duracion <= duracionSeleccionada) {

                // Luego miro que el genero sea "Todas" o el seleccionado en el filtro
                if(generoSeleccinado == "Todas" || generoSeleccinado == pelicula.genero) {

                    // Recorro las sesiones
                    for(let sesion of pelicula.sesiones) {
                        // Cojo las sesiones de los idiomas seleccionados
                        if(idiomasSeleccionados.indexOf(sesion.idioma) > -1) {
                            let fechaHora = new Date(sesion.fecha_hora_inicio);
                            let fecha = fechaHora.getDate() + "/" + (fechaHora.getMonth() + 1) + "/" + fechaHora.getFullYear();

                            // Por ultimo compruebo la fecha seleccionada
                            if(fecha == filtroFecha.textContent) {

                                // Si se cumplen todos los requisitos, se añade la pelicula
                                peliculasMostrar.push(pelicula);

                                // Y se hace un break para salir del for de la sesiones
                                break;
                            }
                        }
                    }        
                }
            }
        }
    };

    dibujarPeliculas();
}

async function dibujarPeliculas() {
    // Vacio el contenedor de peliculas
    contenedorPeliculas.innerHTML = "";

    // Compruebo si ha fallado la API
    if (errorAPI) {
        let mensaje = document.createElement("div");
        mensaje.classList.add("card");
        mensaje.classList.add("my-3");
        mensaje.classList.add("p-3");
        mensaje.setAttribute("role", "alert");

        mensaje.innerHTML = `
            <h4 class="alert-heading">Ha ocurrido un error</h4>
            <p>No se ha podido conectar con el servidor.</p>
            <p>Reccarga la página o inténtalo de nuevo más tarde.</p>`;

        contenedorPeliculas.appendChild(mensaje);
        deshabilitarFiltros();
        return;
    }

    if(peliculasMostrar.length == 0) {
        let h2 = document.createElement("h2");
        h2.textContent = "No hay peliculas con estos filtros";
        contenedorPeliculas.appendChild(h2);
    }

    for(let pelicula of peliculasMostrar) {
        // Creo los elementos del HTML, con las clases bootstrap correspondientes
        let peli = document.createElement("div");
        peli.classList.add("card")
        peli.classList.add("my-3");
        peli.classList.add("p-3");

        let divDatos = document.createElement("div");
        divDatos.classList.add("row");

        let divImg = document.createElement("div");
        divImg.classList.add("col-5");
        divImg.classList.add("col-md-3");
        divImg.classList.add("col-lg-2");

        let img = document.createElement("img");
        img.classList.add("img-thumbnail");
        img.setAttribute("style", "max-width:150px; width:100%");
        // img.setAttribute("src", pelicula.imagen);
        img.setAttribute("src", "./imgs/placeholder.png")
        img.setAttribute("alt", pelicula.titulo);

        let divTituloDescripcion = document.createElement("div");
        divTituloDescripcion.classList.add("col-7");
        divTituloDescripcion.classList.add("col-md-9");
        divTituloDescripcion.classList.add("col-lg-10");

        let divTitulo = document.createElement("div");
        divTitulo.classList.add("row");
        divTitulo.innerHTML = "<h2>"+pelicula.titulo+"</h2>";

        let divDescripcion = document.createElement("div");
        divDescripcion.classList.add("row");
        divDescripcion.textContent = pelicula.resumen;
    
        divImg.appendChild(img);

        divTituloDescripcion.appendChild(divTitulo);
        divTituloDescripcion.appendChild(divDescripcion);
        
        divDatos.appendChild(divImg);
        divDatos.appendChild(divTituloDescripcion);

        let divDatosExtra = document.createElement("div");
        divDatosExtra.classList.add("row");

        let divExtra = document.createElement("div");
        divExtra.classList.add("blockquote-footer");
        divExtra.innerHTML = "Duracion: " + pelicula.duracion + " <div class=\"vr\"></div> Genero: " + pelicula.genero + " <div class=\"vr\"></div> Edad: " + pelicula.clasificacion_edad;

        divDatosExtra.appendChild(divExtra);

        // Creo un mapa de idioma -> array de sesiones
        let map = new Map();

        pelicula.sesiones.forEach(sesion => {
            if(!map.has(sesion.idioma)) {
                map.set(sesion.idioma, []);
            }

            map.get(sesion.idioma).push(sesion);
        });

        let divSesiones = document.createElement("div");
        // Recorro el mapa por cada idioma
        for(let [idioma, sesiones] of map) {
            let divSesionesIdioma = document.createElement("div");
            divSesionesIdioma.classList.add("row");

            let divIdi = document.createElement("div");
            divIdi.classList.add("d-flex");

            let divIdioma = document.createElement("div");
            divIdioma.classList.add("flex-start");
            divIdioma.classList.add("m-1");
            divIdioma.textContent = idioma;

            let divSeparador = document.createElement("div");
            divSeparador.classList.add("flex-fill");
            divSeparador.innerHTML = "<hr>";

            let divSesis = document.createElement("div");
            divSesis.classList.add("row");
            divSesis.classList.add("row-cols-3");
            divSesis.classList.add("row-cols-md-6");

            // Recorro el array de sesiones del idioma y por cada uno creo un boton con la hora
            // TODO: añadir el evento al boton que redirija a la pagina de reserva
            for(let sesion of sesiones) {
                let divSesi = document.createElement("div");
                divSesi.classList.add("col");

                let boton = document.createElement("button");
                boton.classList.add("btn");
                boton.classList.add("btn-primary");
                let fechaHora = new Date(sesion.fecha_hora_inicio);
                let hora = fechaHora.getHours().toString();
                let minutos = fechaHora.getMinutes().toString();

                if(hora.length == 1) {
                    hora = "0" + hora;
                }

                if(minutos.length == 1) {
                    minutos = "0" + minutos;
                }

                boton.textContent = hora + ":" + minutos;

                divSesi.appendChild(boton);
                divSesis.appendChild(divSesi);
            }

            divSesionesIdioma.appendChild(divIdi);
            divIdi.appendChild(divIdioma);
            divIdi.appendChild(divSeparador);
            // divSesionesIdioma.appendChild(divIdioma);
            // divSesionesIdioma.appendChild(divSeparador);
            divSesionesIdioma.append(divSesis);
            divSesiones.appendChild(divSesionesIdioma);
        };

        peli.appendChild(divDatos);
        peli.appendChild(divDatosExtra);
        peli.appendChild(divSesiones);
        contenedorPeliculas.appendChild(peli);
    }
}

// Sincroniza los valores de los filtros de escritorio y móvil
function sincronizarFiltros() {

    // Fecha
    filtroFecha.textContent = arrFechas[iFecha];
    filtroFechaMobile.textContent = arrFechas[iFecha];

    // Botones de fecha
    fechaAnterior.disabled = iFecha === 0;
    fechaAnteriorMobile.disabled = iFecha === 0;

    fechaSiguiente.disabled = iFecha === arrFechas.length - 1;
    fechaSiguienteMobile.disabled = iFecha === arrFechas.length - 1;

    // Género
    filtroGenero.value = generoSeleccinado;
    filtroGeneroMobile.value = generoSeleccinado;

    // Duración
    filtroDuracion.value = duracionSeleccionada;
    filtroDuracionMobile.value = duracionSeleccionada;

    filtroDuracionSel.textContent = duracionSeleccionada;
    filtroDuracionSelMobile.textContent = duracionSeleccionada;

    filtroDuracionMinMobile.textContent = duracionMin;
    filtroDuracionMaxMobile.textContent = duracionMax;

    filtroDuracionMin.textContent = duracionMin;
    filtroDuracionMax.textContent = duracionMax;

    // Idiomas
    document.querySelectorAll("#filtro-idiomas input, #filtro-idiomas-mobile input")
        .forEach(input => {
            input.checked = idiomasSeleccionados.includes(input.value);
        });
}

function deshabilitarFiltros() {

    // Selecciono todos los controles de ambos menús
    let filtros = document.querySelectorAll(
        "#filtro-anterior, " +
        "#filtro-siguiente, " +
        "#filtro-generos, " +
        "#filtro-duracion, " +
        "#filtro-anterior-mobile, " +
        "#filtro-siguiente-mobile, " +
        "#filtro-generos-mobile, " +
        "#filtro-duracion-mobile, " +
        "#filtro-idiomas input, " +
        "#filtro-idiomas-mobile input"
    );

    filtros.forEach(filtro => {
        filtro.disabled = true;
    });
}

// EVENTOS DE FILTROS

// Función para cambiar de fecha
function cambiarFecha(direccion) {
    iFecha += direccion;

    sincronizarFiltros();
    cargarPeliculas();
}

// Fecha anterior
fechaAnterior.addEventListener("click", () => cambiarFecha(-1));
fechaAnteriorMobile.addEventListener("click", () => cambiarFecha(-1));

// Fecha siguiente
fechaSiguiente.addEventListener("click", () => cambiarFecha(1));
fechaSiguienteMobile.addEventListener("click", () => cambiarFecha(1));


// GÉNERO
function cambiarGenero(valor) {
    generoSeleccinado = valor;

    sincronizarFiltros();
    cargarPeliculas();
}

filtroGenero.addEventListener("change", () => {
    cambiarGenero(filtroGenero.value);
});

filtroGeneroMobile.addEventListener("change", () => {
    cambiarGenero(filtroGeneroMobile.value);
});


// IDIOMAS
function cambiarIdioma(input) {

    if (input.checked) {
        if (!idiomasSeleccionados.includes(input.value)) {
            idiomasSeleccionados.push(input.value);
        }
    }
    else {
        let i = idiomasSeleccionados.indexOf(input.value);

        if (i > -1) {
            idiomasSeleccionados.splice(i, 1);
        }
    }

    sincronizarFiltros();
    cargarPeliculas();
}

// Escucho los cambios de los idiomas de escritorio
filtroIdiomas.addEventListener("change", (event) => {
    if (event.target.type === "checkbox") {
        cambiarIdioma(event.target);
    }
});

// Escucho los cambios de los idiomas móviles
filtroIdiomasMobile.addEventListener("change", (event) => {
    if (event.target.type === "checkbox") {
        cambiarIdioma(event.target);
    }
});


// DURACIÓN
function cambiarDuracion(valor, actualizarPeliculas = false) {
    duracionSeleccionada = Number(valor);

    sincronizarFiltros();

    if (actualizarPeliculas) {
        cargarPeliculas();
    }
}

// Escritorio
filtroDuracion.addEventListener("input", () => {
    cambiarDuracion(filtroDuracion.value);
});

filtroDuracion.addEventListener("change", () => {
    cargarPeliculas();
});

// Móvil
filtroDuracionMobile.addEventListener("input", () => {
    cambiarDuracion(filtroDuracionMobile.value);
});

filtroDuracionMobile.addEventListener("change", () => {
    cargarPeliculas();
});

if (errorAPI) {
    dibujarPeliculas();
} else {
    cargarFiltros();
    cargarPeliculas();
}