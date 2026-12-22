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

async function peticionPatch(ruta, datos) {
    const url = `${API_BASE_URL}/${ruta}`;
    const respuesta = await fetch(url, {
        method: "PATCH",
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

// --- Películas ---
export async function obtenerPeliculas() {
  return peticionGet("peliculas/");
}
 
export async function obtenerPeliculaPorId(id) {
  return peticionGet(`peliculas/${id}/`);
}
 
// --- Salas ---
export async function obtenerSalas() {
  return peticionGet("salas/");
}
 
export async function obtenerSalaPorId(id) {
  return peticionGet(`salas/${id}/`);
}
 
// --- Asientos ---
export async function obtenerAsientos() {
  return peticionGet("asientos/");
}
 
export async function obtenerAsientoPorId(id) {
  return peticionGet(`asientos/${id}/`);
}

// --- Sesiones ---
export async function obtenerSesiones() {
  return peticionGet("sesiones/");
}
 
export async function obtenerSesionPorId(id) {
  return peticionGet(`sesiones/${id}/`);
}
 
// --- Usuarios ---
export async function obtenerUsuarios() {
  return peticionGet("usuarios/");
}
 
export async function obtenerUsuarioPorId(id) {
  return peticionGet(`usuarios/${id}/`);
}

export async function actualizarUsuarioPorId(id, datos) {
  return peticionPatch(`usuarios/${id}/`, datos);
}
 
// --- Compras ---
export async function obtenerCompras() {
  return peticionGet("compras/");
}
 
export async function obtenerCompraPorId(id) {
  return peticionGet(`compras/${id}/`);
}
 
// --- Entradas ---
export async function obtenerEntradas() {
  return peticionGet("entradas/");
}
 
export async function obtenerEntradaPorId(id) {
  return peticionGet(`entradas/${id}/`);
}
 
// --- Raíz de la API ---
export async function obtenerRaizApi() {
  return peticionGet("");
}

// --- Usuarios con compras y entradas ---
export async function obtenerUsuariosConCompras() {
  return peticionGet("usuarios-compras/");
}

export async function obtenerUsuarioConComprasPorId(id) {
  return peticionGet(`usuarios-compras/${id}/`);
}

// --- Películas con sesiones ---
export async function obtenerPeliculasConSesiones() {
  return peticionGet("peliculas-sesiones/");
}

export async function obtenerPeliculaConSesionesPorId(id) {
  return peticionGet(`peliculas-sesiones/${id}/`);
}

