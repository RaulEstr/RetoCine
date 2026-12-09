// Importo las funciones que voy a utilizar 
import { obtenerPeliculas, obtenerSesiones, obtenerSesionPorId } from "./peticiones.js";

// Referencias a los elementos de la página
let contenedorPeliculas = document.getElementById("peliculas");
let filtroFecha = document.getElementById("filtro-fecha");
let filtroGenero = document.getElementById("filtro-generos");
let filtroIdiomas = document.getElementById("filtro-idiomas");
let filtroDuracion = document.getElementById("filtro-duracion");
let filtroDuracionMin = document.getElementById("filtro-duracion-min");
let filtroDuracionMax = document.getElementById("filtro-duracion-max");

// Vacio el contenedor de peliculas
contenedorPeliculas.innerHTML = "";

// Cargo los filtros
// Datos de los filtros a coger
let duracionMin = Number.MAX_VALUE;
let duracionMax = Number.MIN_VALUE;
let generos = new Set();
let idiomas = new Set();
let fechas = new Set();

async function cargarFiltros() {
    // Cojo las peliculas y las sesiones de la API
    const peliculas = await obtenerPeliculas();
    const sesiones = await obtenerSesiones();

    // Recorro las peliculas para conseguir las duraciones y los generos
    for(let pelicula of peliculas)  {
        if(pelicula.duracion < duracionMin) {
            duracionMin = pelicula.duracion;
        }
        if(pelicula.duracion > duracionMax) {
            duracionMax = pelicula.duracion;
        }
        generos.add(pelicula.genero);
    }

    // Recorro las sesiones para conseguir los idiomas y las fechas
    for(let sesion of sesiones) {
        idiomas.add(sesion.idioma);
        let fechaHora = new Date(sesion.fecha_hora_inicio);
        let fecha = fechaHora.getDate() + "/" + fechaHora.getMonth() + "/" + fechaHora.getFullYear();
        fechas.add(fecha);
    }

    fechas = Array.from(fechas);
    filtroFecha.textContent = fechas[0];

    filtroGenero.innerHTML = "";
    let option = document.createElement("option");
    option.textContent = "Todas";
    filtroGenero.appendChild(option);
    generos.forEach(genero => {
        let option = document.createElement("option");
        option.textContent = genero;
        filtroGenero.appendChild(option);
    });

    filtroIdiomas.innerHTML = "";
    idiomas.forEach(idioma => {
        let input = document.createElement("input");
        input.classList.add("form-check-input");
        input.setAttribute("type", "checkbox");
        input.setAttribute("id", idioma);
        input.setAttribute("checked", true);

        let label = document.createElement("label");
        label.classList.add("form-check-label");
        label.setAttribute("for", idioma);
        label.textContent = idioma;

        let br = document.createElement("br");
        filtroIdiomas.appendChild(input);
        filtroIdiomas.appendChild(label);
        filtroIdiomas.appendChild(br);
    });

    filtroDuracion.setAttribute("min", duracionMin);
    filtroDuracion.setAttribute("max", duracionMax);
    filtroDuracion.setAttribute("value", duracionMax);
    filtroDuracionMin.textContent = duracionMin;
    filtroDuracionMax.textContent = duracionMax;
}

// Funcion asincrona que carga las peliculas
async function cargarPeliculas() {
    // Cojo las peliculas y las sesiones de la API
    const peliculas = await obtenerPeliculas();
    const sesiones = await obtenerSesiones();

    // Recorro las peliculas
    for(let pelicula of peliculas) {

        // Solo utilizo las peliculas activas
        if(pelicula.activa == true) {

            // Creo los elementos del HTML, con las clases bootstrap correspondientes
            let peli = document.createElement("div");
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
            divTitulo.textContent = pelicula.titulo;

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
    
            // Creo un mapa de idioma->array de IDs de sesiones
            let map = new Map();
            sesiones.forEach(sesion => {
                if(sesion.pelicula == pelicula.id) {
                    if(map.get(sesion.idioma) == null) {
                        map.set(sesion.idioma, []);
                    }
                    let sesiones = map.get(sesion.idioma);
                    sesiones.push(sesion.id)
                    map.set(sesion.idioma, sesiones);
                }
            });

           
            let divSesiones = document.createElement("div");
            // Recorro el mapa por cada idioma
            for(let [idioma, sesiones] of map) {
                let divSesionesIdioma = document.createElement("div");
                divSesionesIdioma.classList.add("row");

                let divIdioma = document.createElement("div");
                divIdioma.classList.add("col-2");
                divIdioma.textContent = idioma;

                let divSeparador = document.createElement("div");
                divSeparador.classList.add("col");
                divSeparador.innerHTML = "<hr>";

                let divSesis = document.createElement("div");
                divSesis.classList.add("row");
                divSesis.classList.add("row-cols-3");
                divSesis.classList.add("row-cols-md-6");

                // Recorro el array de sesiones del idioma y por cada uno creo un boton con la hora
                // TODO: añadir el evento al boton que redirija a la pagina de reserva
                for(let sesion of sesiones) {
                    let datosSesion = await obtenerSesionPorId(sesion);
                    let divSesi = document.createElement("div");
                    divSesi.classList.add("col");

                    let boton = document.createElement("button");
                    boton.classList.add("btn");
                    let fechaHora = new Date(datosSesion.fecha_hora_inicio);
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

                divSesionesIdioma.appendChild(divIdioma);
                divSesionesIdioma.appendChild(divSeparador);
                divSesionesIdioma.append(divSesis);
                divSesiones.appendChild(divSesionesIdioma);
            };

            peli.appendChild(divDatos);
            peli.appendChild(divDatosExtra);
            peli.appendChild(divSesiones);
            contenedorPeliculas.appendChild(peli);
        }
    };
}

// TODO: añadir la funcionalidad de los filtros


// Llamo al metodo para cargar peliculas
cargarFiltros();
cargarPeliculas();