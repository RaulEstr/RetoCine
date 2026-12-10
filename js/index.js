// Importo las funciones que voy a utilizar 
import { obtenerPeliculas, obtenerSesiones, obtenerSesionPorId } from "./peticiones.js";

// TODO: la imagen, que todavia esta con el placeholder
// TODO: cambiar tambien los filtros del offcanvas 
// TODO: añadir un mensaje si no carga la API y para cuando no haya peliculas con los filtro aplicados
// TODO: (mirar si no es muy coñazo) que los datos de los filtros sean por la fecha y no de todas las peliculas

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

// Cargo los filtros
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

// Cojo las peliculas y las sesiones de la API
const peliculas = await obtenerPeliculas();
const sesiones = await obtenerSesiones();

// Funcion que carga los filtros
async function cargarFiltros() {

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
        }
    }
    duracionSeleccionada = duracionMax;
    filtroDuracionSel.textContent = duracionSeleccionada;

    // Recorro las sesiones para conseguir los idiomas y las fechas
    for(let sesion of sesiones) {
        idiomas.add(sesion.idioma);
        let fechaHora = new Date(sesion.fecha_hora_inicio);
        let fecha = fechaHora.getDate() + "/" + fechaHora.getMonth() + "/" + fechaHora.getFullYear();
        fechas.add(fecha);
    }

    // Guardo las fechas en un array y las ordeno
    arrFechas = Array.from(fechas);
    arrFechas.sort(function(a,b) {
        return new Date(b.date) - new Date(a.date);
    });
    filtroFecha.textContent = arrFechas[iFecha];

    // Recorro los generos para crear el select con las options
    filtroGenero.innerHTML = "";
    let option = document.createElement("option");
    option.textContent = "Todas";
    filtroGenero.appendChild(option);
    generos.forEach(genero => {
        let option = document.createElement("option");
        option.textContent = genero;
        option.setAttribute("value", genero);
        filtroGenero.appendChild(option);
    });

    // Recorro los idiomas para crear los checkboxes
    filtroIdiomas.innerHTML = "";
    idiomas.forEach(idioma => {
        let input = document.createElement("input");
        input.classList.add("form-check-input");
        input.setAttribute("type", "checkbox");
        input.setAttribute("id", idioma);
        input.setAttribute("checked", true);
        input.setAttribute("value", idioma);
        idiomasSeleccionados.push(idioma);

        let label = document.createElement("label");
        label.classList.add("form-check-label");
        label.setAttribute("for", idioma);
        label.textContent = idioma;

        let br = document.createElement("br");
        filtroIdiomas.appendChild(input);
        filtroIdiomas.appendChild(label);
        filtroIdiomas.appendChild(br);

        // Evento de los checkbox para añadir o quitar del array el idioma clickado
        input.addEventListener("change", () => {
            if(!input.checked) {
                let i = idiomasSeleccionados.indexOf(input.value);
                if(i > -1) {
                    idiomasSeleccionados.splice(i, 1);
                }
            }
            else {
                idiomasSeleccionados.push(input.value);
            }
            cargarPeliculas();
        });

    });

    filtroDuracion.setAttribute("min", duracionMin);
    filtroDuracion.setAttribute("max", duracionMax);
    filtroDuracion.setAttribute("value", duracionMax);
    filtroDuracionMin.textContent = duracionMin;
    filtroDuracionMax.textContent = duracionMax;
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
                    for(let sesion of sesiones) {

                        // Cojo las sesiones de la pelicula
                        if(sesion.pelicula == pelicula.id) {

                            // Cojo las sesiones de los idiomas seleccionados
                            if(idiomasSeleccionados.indexOf(sesion.idioma) > -1) {
                                let fechaHora = new Date(sesion.fecha_hora_inicio);
                                let fecha = fechaHora.getDate() + "/" + fechaHora.getMonth() + "/" + fechaHora.getFullYear();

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
        }
    };

    dibujarPeliculas();
}

async function dibujarPeliculas() {
    // Vacio el contenedor de peliculas
    contenedorPeliculas.innerHTML = "";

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
                boton.classList.add("btn-primary");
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
}

// EVENTOS DE FILTROS
fechaAnterior.addEventListener("click", () => {
    iFecha--;
    filtroFecha.textContent = arrFechas[iFecha];
    if(iFecha == 0) {
        fechaAnterior.setAttribute("disabled", "true");
    }
    fechaSiguiente.removeAttribute("disabled");
    cargarPeliculas();
});

fechaSiguiente.addEventListener("click", () => {
    iFecha++;
    filtroFecha.textContent = arrFechas[iFecha];
    if(iFecha == arrFechas.length - 1) {
        fechaSiguiente.setAttribute("disabled", "true");
    }
    fechaAnterior.removeAttribute("disabled");
    cargarPeliculas();
});

// Evento que carga las peliculas dependiendo del genero
filtroGenero.addEventListener("change", () => {
    generoSeleccinado = filtroGenero.value;
    cargarPeliculas();
});

// evento que carga las peliculas dependiendo de la duracion
// este evento ocurre cuando se levanta el click del range
filtroDuracion.addEventListener("change", ()=> {
    duracionSeleccionada = filtroDuracion.value;
    cargarPeliculas();
});

// Evento que cambia el span idnicando los minutos seleccionados
// este evento cambia a medida que se arrastra el range
filtroDuracion.addEventListener("input", () => {
    filtroDuracionSel.textContent = filtroDuracion.value;
});

cargarFiltros();
cargarPeliculas();

    
