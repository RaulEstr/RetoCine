

let precio = 0 //se rellena cuando responde la API (en el punto 4)
let cantidad = 0 //numero de entradas elegidas

//*1. Sacar del localStorage la sesion y el usuario (todavia no sabemos si es vip o no)

//Con estos ID en la url de 2 fetch sacaremos la sesion y el usuario
//un fetch con idsesion para saber su precio y otro para userid para saber si es vip o no
const sesion = localStorage.getItem("idsesion")
const userId = localStorage.getItem("userId"); //puede ser null si no se ha hecho login


//*2. Coger con el DOM el precio y el aviso vip (el aviso se muestra cuando llega el precio de la API)
let precioUn = document.getElementById("precio-unidad");
let avisoVip = document.getElementById("aviso-vip");


//*3. La gestion del contador: cogemos la celda y los botones + y −
let celdaCant = document.getElementById("cantidad");
let masBotn = document.getElementById("mas");
let menosBotn = document.getElementById("menos");

//el boton de continuar (se usa en los puntos 6 y 7)
let botonContinuar = document.getElementById("continuar");

//la imagen y el titulo de la pelicula (se rellenan en el punto 9)
let imgPelicula = document.getElementById("imagen-pelicula")
let tituloPelicula = document.getElementById("titulo-pelicula")

//toast de aviso si no ha iniciado sesion
let toastAviso = document.getElementById("toast-aviso");

function estaLogueado() {
    const isLogged = localStorage.getItem("isLogged") === "true";
    const id = localStorage.getItem("userId");
    return isLogged && id !== null && id !== "";
}

function mostrarToastLogin() {
    const toast = bootstrap.Toast.getOrCreateInstance(toastAviso);
    toast.show();
}

//si no ha iniciado sesion, al intentar hacer click en los botones mostramos el toast
if (!estaLogueado()) {
    masBotn.addEventListener("click", mostrarToastLogin);
    menosBotn.addEventListener("click", mostrarToastLogin);
}


//*4. Pedimos la sesion a la API para saber el precio que tiene ESTA sesion en concreto y despues el usuario para saber su rol, vip o no vip
fetch("https://backend-despliegue-atum.onrender.com/api/sesiones/" + sesion + "/")
.then(response => {
    if(!response.ok){
        throw new Error("Error en la respuesta: " + response.statusText);
    }
    return response.json();
})
.then(data => {
    precio = Number(data.precio_base) //la api manda el precio como texto
    precioUn.textContent = precio.toFixed(2) //mostramos el precio de una entrada nada mas cargar

    if (!estaLogueado()) {
        return null;
    }

    //cuando ya tenemos el precio base, pedimos el usuario a la API para saber su rol
    return fetch("https://backend-despliegue-atum.onrender.com/api/usuarios/" + userId + "/")
        .then(res => {
            if(!res.ok){
                throw new Error("Error en la respuesta: " + res.statusText);
            }
            return res.json();
        });
})
.then(dataUsuario => {
    //si es vip, el precio baja un 15% y se muestra el aviso
    if(dataUsuario && dataUsuario.rol == "VIP"){
        precio = Number((precio * 0.85).toFixed(2)) // 0.85 es lo mismo que quitar un 15%, con 2 decimales
        precioUn.textContent = precio.toFixed(2)
        avisoVip.classList.remove("d-none") //el texto del aviso ya esta en el HTML
    }

    //los botones funcionan solo cuando ya sabemos el precio final (con o sin descuento)
    if (estaLogueado()) {
        masBotn.addEventListener("click", aumentar);
        menosBotn.addEventListener("click", disminuir);
    }
})
.catch(error => console.error(error))



//*5. Las funciones para aumentar y disminuir la cantidad de entradas
//*(los addEventListener se ponen en el punto 4, cuando ya sabemos el precio)
function aumentar(){
    if (!estaLogueado()) {
        mostrarToastLogin();
        return;
    }

    cantidad++
    celdaCant.textContent = cantidad
    precioUn.textContent = (cantidad * precio).toFixed(2) //dos decimales

    //guardar la cantidad de entradas en tiempo real para la siguiente pagina
    localStorage.setItem("cantidad-entradas",cantidad)

    actualizarContinuar() //activar o desactivar el boton de paso a la siguiente pagina
}

function disminuir(){
    if (!estaLogueado()) {
        mostrarToastLogin();
        return;
    }

    if(cantidad >=1){  //solo resta si hay al menos 1, para que nunca baje de 0
    cantidad--
    celdaCant.textContent = cantidad
    precioUn.textContent = (cantidad * precio).toFixed(2) //dos decimales
    }

    //guardar la cantidad de entradas en tiempo real para la siguiente pagina
    localStorage.setItem("cantidad-entradas",cantidad)

    actualizarContinuar() //activar o desactivar el boton de paso a la siguiente pagina
}

//*6. Boton de continuar: empieza desactivado en el HTML y solo se puede pulsar cuando hay al menos 1 entrada
//*(si vuelven a 0, se desactiva otra vez)
function actualizarContinuar(){
 if(cantidad == 0){
        botonContinuar.disabled = true   //no hay entradas: apagado
    } else {
        botonContinuar.disabled = false  //hay al menos una: encendido
    }
}

//*7. Al pulsarlo vamos a elegir los asientos (la cantidad ya esta en localStorage)
botonContinuar.addEventListener("click", () => {
    if (!estaLogueado()) {
        mostrarToastLogin();
        return;
    }
    window.location.href = "eleccionAsientos.html"
})

//*8. Leer lo que ha guardado mi compañero en localStorage para construir la URL con el id de la pelicula
//*y sacar la imagen y el nombre
const pelicula = localStorage.getItem("idpelicula")

//*9. Llamada a la api mediante fetch para mostrar la pelicula
fetch("https://backend-despliegue-atum.onrender.com/api/peliculas/" + pelicula + "/") //la barrita del final es mania de Django
.then(response => {
    if(!response.ok){
        throw new Error("Error en la respuesta: " + response.statusText);
    }
    return response.json();
})
.then(data => {
    imgPelicula.setAttribute("src",data.imagen) //como hemos cogido el objeto concreto que necesitamos, ya podemos usar sus atributos
    tituloPelicula.textContent = data.titulo
})
.catch(error => {
    console.error(error)
})
