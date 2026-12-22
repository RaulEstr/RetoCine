//1. Sacar los datos de loscalstorage
/* 1.1 El objeto resumen-compra: De aqui se saca el nombre de los asisnetos, el precio de la entrada
el precio total y el numero de compra */

 const resumen = JSON.parse(localStorage.getItem("resumen-compra"))

 //cogemos de localstorage el id de la sesion y de la pelicula para pedirselas a la API
 const idSesion = localStorage.getItem("idsesion")
 const idPelicula = localStorage.getItem("idpelicula") 


 //2.DOM
const idCompra = document.getElementById("id-compra")
const precioEntrada = document.getElementById("precio-entrada")
const precioTotal = document.getElementById("precio-total")
const asientos = document.getElementById("asientos")
const huecoSala = document.getElementById("sala")
const huecoIdioma = document.getElementById("idioma")
const huecoFecha = document.getElementById("fecha")
const huecoTitulo = document.getElementById("titulo-pelicula")

//3. mostrar loq ue ya tengo en el objeto resumen (no necesito la api)
idCompra.textContent = resumen.idCompra;
precioEntrada.textContent = resumen.precioEntrada
precioTotal.textContent = resumen.precioTotal
asientos.textContent = resumen.asientos.join(",") //Para que no salgan pegados

//4. pedir la sesiona  la api: sala, idioma y fecha
fetch("https://backend-despliegue-atum.onrender.com/api/sesiones/" + idSesion + "/", {
})
  .then((res) => {
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    return res.json();
  })
  .then((dataSesion) => {
    //como solo se usan una vez no los guardo en variables
    huecoSala.textContent = dataSesion.sala
    huecoIdioma.textContent = dataSesion.idioma

    //Gestionar la hora:
    huecoFecha.textContent = new Date(dataSesion.fecha_hora_inicio).toLocaleString("es-ES")
  })
  .catch((err) => {
    console.error("Error en fetch:", err);
  });

  

//5. pedir la pelicula a la api (el titulo)
fetch("https://backend-despliegue-atum.onrender.com/api/peliculas/" + idPelicula + "/", {
})
  .then((res) => {
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    return res.json();
  })
  .then((dataPelicula) => {
    pelicula = dataPelicula.titulo

    const tituloPelicula = document.getElementById("titulo-pelicula")
    tituloPelicula.textContent = pelicula
  })
  .catch((err) => {
    console.error("Error en fetch:", err);
  });

