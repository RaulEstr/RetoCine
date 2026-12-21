

//*1. Sacar del localStorage la sesion y el usuario (todavia no sabemos si es vip o no)

let precio = 0 //se rellena cuando responde la API (al final del archivo)
let cantidad = 0 //numero de entradas elegidas

const sesion = localStorage.getItem("idsesion")


//sacar el usuario de localstorage
//el login de mi compañero solo guarda el id del usuario en "userId", como texto (por eso no hace falta JSON.parse)
//si no ha iniciado sesion, userId vale null
const userId = localStorage.getItem("userId");


//*2. Si el usuario es VIP o no ya no se mira aqui: el rol hay que pedirselo a la API (ver el punto 10)


//*3. Coger con el DOM el precio y el aviso vip (el aviso se muestra cuando llega el precio de la API)
let precioUn = document.getElementById("precio-unidad");
let avisoVip = document.getElementById("aviso-vip");


//*4. La gestion del contador: cogemos la celda y los botones + y −
let celdaCant = document.getElementById("cantidad");
let masBotn = document.getElementById("mas");
let menosBotn = document.getElementById("menos");


//*5. Las funciones para aumentar y disminuir la cantidad de entradas
//*(los addEventListener se ponen al final, cuando ya sabemos el precio)
function aumentar(){
    cantidad++
    celdaCant.textContent = cantidad
    precioUn.textContent = (cantidad * precio).toFixed(2) //dos decimales

    //guardar la cantidad de entradas en tiempo real para la siguiente pagina
    localStorage.setItem("cantidad-entradas",cantidad)

    actualizarContinuar() //activar o desactivar el boton de paso a la siguiente pagina
}

function disminuir(){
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
let botonContinuar = document.getElementById("continuar");
function actualizarContinuar(){
    botonContinuar.disabled = cantidad === 0 //true si es 0 -> desactivado
}

//*7. Al pulsarlo vamos a elegir los asientos (la cantidad ya esta en localStorage)
botonContinuar.addEventListener("click", () => {
    window.location.href = "eleccionAsientos.html"
})

//*8. Leer lo que ha guardado mi compañero en localStorage para construir la URL con el id de la pelicula
//*y sacar la imagen y el nombre
const pelicula = JSON.parse(
    localStorage.getItem("idpelicula")
);

let imgPelicula = document.getElementById("imagen-pelicula")
let tituloPelicula = document.getElementById("titulo-pelicula")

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


//*10. Pedimos la sesion a la API para saber el precio real y despues el usuario para saber su rol
if (userId === null) {
    //no hay nadie con la sesion iniciada: avisamos y no activamos los botones + y -
    //(asi no puede elegir entradas ni continuar sin estar identificado)
    //reutilizamos la caja del aviso vip, pero en amarillo (alert-warning) en vez de azul
    avisoVip.classList.remove("d-none", "alert-info")
    avisoVip.classList.add("alert-warning")
    avisoVip.textContent = "Tienes que iniciar sesión para comprar entradas"
} else {
    fetch("https://backend-despliegue-atum.onrender.com/api/sesiones/" + sesion + "/")
    .then(response => {
        if(!response.ok){
            throw new Error("Error en la respuesta: " + response.statusText);
        }
        return response.json();
    })
    .then(data => {
        precio = Number(data.precio_base)

        //cuando ya tenemos el precio base, pedimos el usuario a la API para saber su rol
        //con "return fetch" el siguiente .then espera a que responda esta peticion
        return fetch("https://backend-despliegue-atum.onrender.com/api/usuarios/" + userId + "/")
    })
    .then(response => {
        if(!response.ok){
            throw new Error("Error en la respuesta: " + response.statusText);
        }
        return response.json();
    })
    .then(dataUsuario => {
        //si es vip, el precio baja un 15% y se muestra el aviso
        if(dataUsuario.rol === "VIP"){
            precio = Number((precio * 0.85).toFixed(2)) // 0.85 es lo mismo que quitar un 15%, con 2 decimales
            avisoVip.classList.remove("d-none")
            avisoVip.textContent = "Precio VIP: " + precio.toFixed(2)
        }

        //los botones funcionan solo cuando ya sabemos el precio final (con o sin descuento)
        masBotn.addEventListener("click", aumentar);
        menosBotn.addEventListener("click", disminuir);
    })
    .catch(error => console.error(error))
}
