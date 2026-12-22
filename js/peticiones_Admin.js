const API_BASE_URL = "https://backend-despliegue-atum.onrender.com/api";

async function peticionGet(ruta) {
  const url = `${API_BASE_URL}/${ruta}`;
  const respuesta = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
  });
 
  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status} al consultar ${url}`);
  }
 
  return respuesta.json();
}

async function peticionPost(ruta, datos) {
  const url = `${API_BASE_URL}/${ruta}`;

  const respuesta = await fetch(url, {
    method: "POST",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status} al consultar ${url}`);
  }

  return respuesta.json();
}

//el comando de borrado da error 409 conflicto en la funcion borrado de pelicula
async function peticionDelete(ruta) {
    const url = `${API_BASE_URL}/${ruta}`;
    console.log("url "+url)
    const respuesta = await fetch(url,{
                    method: "DELETE"
                });
  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status} al consultar ${url}`);
  }

  return true;
}

async function peticionPatch(ruta,datos){
  // pasarle los datos al body
  const url = `${API_BASE_URL}/${ruta}`;

  const respuesta = await fetch(url,{
                  method: "PATCH",
                  headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                  },
                 body: JSON.stringify(datos)
                });

  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status} al consultar ${url}`);
  }

}

// --- Películas ---
export async function obtenerPeliculas() {
  return peticionGet("peliculas/");
}
 
export async function obtenerPeliculaPorId(id) {
  return peticionGet(`peliculas/${id}/`);
}
export async function borrarPelicula(id){
    return peticionDelete(`peliculas/${id}/`);
} 

export async function modificarPeliculaPorId(id,datos){
  return peticionPatch(`peliculas/${id}/`,datos);
}
export async function aniadirPelicula(datos) {
  return peticionPost(`peliculas/`,datos)
}

// --- Salas ---
export async function obtenerSalas() {
  return peticionGet("salas/");
}
 
export async function obtenerSalaPorId(id) {
  return peticionGet(`salas/${id}/`);
}
 
// --- Asientos ---
async function obtenerAsientos() {
  return peticionGet("asientos/");
}

export async function obtenerAsientosPorSesion(idSesion) {
    const respuesta = await fetch(API_BASE_URL+"/asientos/");
    const asientos = await respuesta.json();

    return asientos.filter(asiento => asiento.sala === Number(idSesion));
}

async function obtenerAsientoPorId(id) {
  return peticionGet(`asientos/${id}/`);
}
 
// --- Sesiones ---
async function obtenerSesiones() {
  return peticionGet("sesiones/");
}
 
async function obtenerSesionPorId(id) {
  return peticionGet(`sesiones/${id}/`);
}

async function modificarSesionPorId(id){
  return peticionPatch(`sesiones/${id}/`)
}

export async function obtenerSesionesPorSala(idSala) {
    const respuesta = await fetch(API_BASE_URL+"/sesiones/");
    const sesiones = await respuesta.json();

    return sesiones.filter(sesion => sesion.sala === Number(idSala));
}

// --- Usuarios ---
export async function obtenerUsuarios() {
  return peticionGet("usuarios/");
}
 
export async function obtenerUsuarioPorId(id) {
  return peticionGet(`usuarios/${id}/`);
}
 
// --- Compras ---
export async function obtenerCompras() {
  return peticionGet("compras/");
}
 
export async function obtenerCompraPorId(id) {
  return peticionGet(`compras/${id}/`);
}

export async function borrarCompras(id){
    return peticionDelete(`compras/${id}/`);
}

export async function obtenerEntradasCompra(idCompra) {
  const respuesta = await fetch(API_BASE_URL+"/entradas/");
  const entradas = await respuesta.json();

  return entradas.filter(entrada => entrada.compra === Number(idCompra));
}
 
// --- Entradas ---
async function obtenerEntradas() {
  return peticionGet("entradas/");
}
 
async function obtenerEntradaPorId(id) {
  return peticionGet(`entradas/${id}/`);
}
 
// --- Raíz de la API ---
async function obtenerRaizApi() {
  return peticionGet("");
}


