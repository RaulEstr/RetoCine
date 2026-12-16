import {obtenerSesionesPorSala,obtenerAsientosPorSesion,obtenerSalas,obtenerPeliculaPorId} from '../js/peticiones.js'
const cuerSala= document.getElementById("cuerpoSala");
const cuerSesion= document.getElementById("cuerpoSesiones");
const cuerAsiento= document.getElementById("cuerpoAsiento");

async function llenarAsientos(idSala) {
    
    const asientos= await obtenerAsientosPorSesion(idSala)
    console.log(asientos);
    for (const asiento of asientos) {
        
        const tr = document.createElement("tr");

        const td1 = document.createElement("td");
        td1.textContent = asiento.id;

        const td2 = document.createElement("td");
        td2.textContent = asiento.fila;

        const td3 = document.createElement("td");
        td3.textContent = asiento.numero;

        tr.append(td1, td2, td3);
        
        cuerAsiento.appendChild(tr);
    }
}

async function llenarSesion(idSala) {
    const sesiones = await obtenerSesionesPorSala(idSala)
    
    for (const sesion of sesiones) {
        const tr = document.createElement("tr");

        const pelicula = await obtenerPeliculaPorId(sesion.pelicula);

        const td1 = document.createElement("td");
        td1.textContent = sesion.id;

        const td2 = document.createElement("td");
        td2.textContent = pelicula.titulo;

        const td3 = document.createElement("td");
        td3.textContent = sesion.idioma;

        const td4 = document.createElement("td");
        td4.textContent = `${sesion.precio_base} €`;

        const td5 = document.createElement("td");
        td5.textContent = sesion.fecha_hora_inicio
            .replace("T", " ")
            .replace("Z", "")
            .slice(0, 16);

        const td6 = document.createElement("td");

        const button = document.createElement("button");
        button.className = "btn btn-primary btn-sm";
        button.textContent = "Detalles";
        button.addEventListener("click",()=>{llenarAsientos(`${sesion.sala}`)});
        button.setAttribute("data-bs-toggle", "collapse");
        button.setAttribute("data-bs-target", "#asientos");

        td6.appendChild(button);

        tr.append(td1, td2, td3, td4, td5, td6);

        cuerSesion.appendChild(tr);
    }

}

async function llenarSalas() {
    
    const salas= await obtenerSalas();

    salas.forEach(sala => {

        const tr = document.createElement("tr");

        const td1 = document.createElement("td");
        td1.textContent = `${sala.id}`;

        const td2 = document.createElement("td");
        td2.textContent = `${sala.numero}`;

        const td3 = document.createElement("td");
        td3.textContent = `${sala.nombre}`;

        const td4 = document.createElement("td");
        td4.textContent = `${sala.tipo}`;

        const td5 = document.createElement("td");

        const button = document.createElement("button");
        button.className = "btn btn-primary btn-sm";
        button.textContent = "Detalles";
        button.addEventListener("click",()=>{llenarSesion(`${sala.id}`)});
        button.setAttribute("data-bs-toggle", "collapse");
        button.setAttribute("data-bs-target", "#sesiones1");

        td5.appendChild(button);

        tr.append(td1, td2, td3, td4, td5);
        
        cuerSala.appendChild(tr);
    });



}

llenarSalas()




