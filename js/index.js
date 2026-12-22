// Importo las funciones que voy a utilizar 
import { obtenerPeliculasConSesiones, obtenerUsuarioPorId } from "./peticiones.js";

// Referencias a los elementos de la página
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
let imagenesPubli = [document.getElementById("imgPubli1"), document.getElementById("imgPubli2")];
let toastAviso = document.getElementById("toast-aviso");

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

// Funcion que carga los filtros de la pagina
function cargarFiltros() {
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

    // Guardo las fechas en un array para poder ordenarlas
    arrFechas = Array.from(fechas);
    arrFechas.sort((a, b) => {
    let [diaA, mesA, anioA] = a.split("/").map(Number);
    let [diaB, mesB, anioB] = b.split("/").map(Number);

    return new Date(anioA, mesA - 1, diaA) -
           new Date(anioB, mesB - 1, diaB);
    });
    if (arrFechas.length > 0) {
        filtroFecha.textContent = arrFechas[iFecha];
    } else {
        filtroFecha.textContent = "";
    }
    fechaAnterior.disabled = true;
    fechaSiguiente.disabled = arrFechas.length <= 1;

    // Creo las opciones de género
    filtroGenero.innerHTML = "";

    let optionTodas = document.createElement("option");
    optionTodas.textContent = "Todas";
    optionTodas.value = "Todas";
    filtroGenero.appendChild(optionTodas);

    generos.forEach(genero => {
        let option = document.createElement("option");
        option.textContent = genero;
        option.value = genero;
        filtroGenero.appendChild(option);
    });

    // Creo los checkboxes de idiomas
    filtroIdiomas.innerHTML = "";

    idiomasSeleccionados = Array.from(idiomas);

    idiomas.forEach(idioma => {
        let divCheck = document.createElement("div");
        divCheck.classList.add("form-check");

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

        divCheck.appendChild(input);
        divCheck.appendChild(label);
        filtroIdiomas.appendChild(divCheck);
    });

    filtroDuracion.min = duracionMin;
    filtroDuracion.max = duracionMax;
    filtroDuracion.value = duracionMax;
    filtroDuracionMin.textContent = duracionMin;
    filtroDuracionMax.textContent = duracionMax;
}

// Funcion mete en el array de peliculas a mostrar las peliculas que cumplan con los filtros
function cargarPeliculas() {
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

function dibujarPeliculas() {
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
            <p>Recarga la página o inténtalo de nuevo más tarde.</p>`;

        contenedorPeliculas.appendChild(mensaje);
        deshabilitarFiltros();
        return;
    }

    if(peliculasMostrar.length == 0) {
        let h2 = document.createElement("h2");
        h2.textContent = "No hay películas con estos filtros";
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
        img.classList.add("imagen-cartelera")
        img.setAttribute("src", pelicula.imagen);
        // img.setAttribute("src", "./imgs/placeholder.png")
        img.setAttribute("alt", pelicula.titulo);

        let divTituloDescripcion = document.createElement("div");
        divTituloDescripcion.classList.add("col-7");
        divTituloDescripcion.classList.add("col-md-9");
        divTituloDescripcion.classList.add("col-lg-10");

        let divTitulo = document.createElement("div");
        let h2Titulo = document.createElement("h2");
        h2Titulo.textContent = pelicula.titulo;
        divTitulo.appendChild(h2Titulo);

        let divDescripcion = document.createElement("div");
        divDescripcion.textContent = pelicula.resumen;
    
        divImg.appendChild(img);

        divTituloDescripcion.appendChild(divTitulo);
        divTituloDescripcion.appendChild(divDescripcion);
        
        divDatos.appendChild(divImg);
        divDatos.appendChild(divTituloDescripcion);

        let divDatosExtra = document.createElement("div");
        divDatosExtra.classList.add("mt-2");

        let divExtra = document.createElement("div");
        divExtra.classList.add("blockquote-footer");

        let spanDuracion = document.createElement("span");
        spanDuracion.textContent = "Duración: " + pelicula.duracion + " min ";

        let vr1 = document.createElement("div");
        vr1.classList.add("vr");

        let spanGenero = document.createElement("span");
        spanGenero.textContent = " Género: " + pelicula.genero + " ";

        let vr2 = document.createElement("div");
        vr2.classList.add("vr");

        let spanEdad = document.createElement("span");
        spanEdad.textContent = " Edad: " + pelicula.clasificacion_edad;

        divExtra.appendChild(spanDuracion);
        divExtra.appendChild(vr1);
        divExtra.appendChild(spanGenero);
        divExtra.appendChild(vr2);
        divExtra.appendChild(spanEdad);

        divDatosExtra.appendChild(divExtra);

        // Creo un mapa de idioma -> array de sesiones
        let map = new Map();

        pelicula.sesiones.forEach(sesion => {
            if(idiomasSeleccionados.indexOf(sesion.idioma) > -1) {
                let fechaHora = new Date(sesion.fecha_hora_inicio);
                let fecha = fechaHora.getDate() + "/" + (fechaHora.getMonth() + 1) + "/" + fechaHora.getFullYear();

                if(fecha == filtroFecha.textContent) {
                    if(!map.has(sesion.idioma)) {
                        map.set(sesion.idioma, []);
                    }

                    map.get(sesion.idioma).push(sesion);
                }
            }
        });

        let divSesiones = document.createElement("div");
        // Recorro el mapa por cada idioma
        for(let [idioma, sesiones] of map) {
            sesiones.sort((a, b) => {
                return new Date(a.fecha_hora_inicio) - new Date(b.fecha_hora_inicio);
            });
            let divSesionesIdioma = document.createElement("div");
            divSesionesIdioma.classList.add("mt-2");

            let divIdi = document.createElement("div");
            divIdi.classList.add("d-flex");

            let divIdioma = document.createElement("div");
            divIdioma.classList.add("m-1");
            divIdioma.textContent = idioma;

            let divSeparador = document.createElement("div");
            divSeparador.classList.add("flex-fill");
            divSeparador.innerHTML = "<hr>";

            let divSesis = document.createElement("div");
            divSesis.classList.add("row");
            divSesis.classList.add("row-cols-3");
            divSesis.classList.add("row-cols-md-6");
            divSesis.classList.add("g-2");

            // Recorro el array de sesiones del idioma y por cada uno creo un boton con la hora
            for(let sesion of sesiones) {
                let divSesi = document.createElement("div");
                divSesi.classList.add("col");

                let boton = document.createElement("button");
                boton.classList.add("btn");
                boton.classList.add("btn-primary");

                // Evento del boton, redirige a la pagina para elegir las entradas
                boton.addEventListener("click", () => {
                    localStorage.setItem("idpelicula", pelicula.id);
                    localStorage.setItem("idsesion", sesion.id);

                    window.location.href = "paginas/cliente/elegirEntradas.html";
                });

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
            divSesionesIdioma.appendChild(divSesis);
            divSesiones.appendChild(divSesionesIdioma);
        };

        peli.appendChild(divDatos);
        peli.appendChild(divDatosExtra);
        peli.appendChild(divSesiones);
        contenedorPeliculas.appendChild(peli);
    }
}

// Funcion que deshabilita los filtros en caso de que no se conecte a la api
function deshabilitarFiltros() {
    let filtros = document.querySelectorAll(
        "#filtro-anterior, " +
        "#filtro-siguiente, " +
        "#filtro-generos, " +
        "#filtro-duracion, " +
        "#filtro-idiomas input"
    );

    filtros.forEach(filtro => {
        filtro.disabled = true;
    });
}

// Función para cambiar de fecha
function cambiarFecha(direccion) {
    let nuevaFecha = iFecha + direccion;
    if (nuevaFecha < 0 || nuevaFecha >= arrFechas.length) {
        return;
    }

    iFecha = nuevaFecha;
    filtroFecha.textContent = arrFechas[iFecha];
    if(iFecha <= 0) {
        fechaAnterior.disabled = true;
    }
    else {
        fechaAnterior.disabled = false;
    }

    if(iFecha >= arrFechas.length - 1) {
        fechaSiguiente.disabled = true;
    }
    else {
        fechaSiguiente.disabled = false;
    }

    cargarPeliculas();
}

// Eventos de los filtros de las flechas de la fecha
fechaAnterior.addEventListener("click", () =>  {
    cambiarFecha(-1)
});
fechaSiguiente.addEventListener("click", () => {
    cambiarFecha(1)
});

// Evento del select del genero
filtroGenero.addEventListener("change", () => {
    generoSeleccinado = filtroGenero.value;
    cargarPeliculas();
});

// Eventos de los checks de los idioams
filtroIdiomas.addEventListener("change", (event) => {
    if (event.target.type == "checkbox") {
        if (event.target.checked) {
            if (!idiomasSeleccionados.includes(event.target.value)) {
                idiomasSeleccionados.push(event.target.value);
            }
        } else {
            let i = idiomasSeleccionados.indexOf(event.target.value);
            if (i > -1) {
                idiomasSeleccionados.splice(i, 1);
            }
        }

        cargarPeliculas();
    }
});

// Eventos del range de duracion, hay dos, uno que cambia el valor a tiempo real mientras arrastra y otro que aplica el filtro cuando suelta el raton
filtroDuracion.addEventListener("input", () => {
    duracionSeleccionada = Number(filtroDuracion.value);
    filtroDuracionSel.textContent = duracionSeleccionada;
});
filtroDuracion.addEventListener("change", () => {
    duracionSeleccionada = Number(filtroDuracion.value);
    filtroDuracionSel.textContent = duracionSeleccionada;
    cargarPeliculas();
});

// Evento al hacer click en la imagen promocional
imagenesPubli.forEach(imagen => {
    imagen.addEventListener("click", async () => {
        if (localStorage.getItem("isLogged") == "true") {
            try {
                let user = await obtenerUsuarioPorId(localStorage.getItem("userId"));
                if (user.rol == "CLIENTE") {
                    window.location.href = "paginas/cliente/vip.html";
                } else if (user.rol == "VIP" || user.rol == "ADMIN") {
                    window.location.href = "paginas/cliente/promos.html";
                }
            } catch (error) {
                console.error("Error al comprobar el usuario:", error);
            }
        } else {
            let toast = bootstrap.Toast.getOrCreateInstance(toastAviso);
            toast.show();
        }
    });
});

if (errorAPI) {
    dibujarPeliculas();
} else {
    cargarFiltros();
    cargarPeliculas();
}