const API_BASE_URL = "http://127.0.0.1:8000/api";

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
//el comando de borrado da error 409 conflicto 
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

// --- Salas ---
async function obtenerSalas() {
  return peticionGet("salas/");
}
 
async function obtenerSalaPorId(id) {
  return peticionGet(`salas/${id}/`);
}
 
// --- Asientos ---
async function obtenerAsientos() {
  return peticionGet("asientos/");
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

export async function obtenerEntradasCompra(idCompra) {
const respuesta = await fetch("http://127.0.0.1:8000/api/entradas/");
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


