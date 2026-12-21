import {obtenerSesionesPorSala,obtenerAsientosPorSesion,obtenerSalas,obtenerPeliculaPorId} from '../js/peticiones_Admin.js'
//obtener los tags del html
const cuerSala= document.getElementById("cuerpoSala");
const cuerSesion= document.getElementById("cuerpoSesiones");
const cuerAsiento= document.getElementById("cuerpoAsiento");
//funcion para llenar la tabla de los asientos
async function llenarAsientos(idSala) {
    //usar la funcion de peticiones para obtener todas la entradas que coincidan con el ID introducido
    const asientos= await obtenerAsientosPorSesion(idSala)
    //console.log(asientos);
    //crear y añadir elementos para que parezcan en el html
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
//Funcion para llenar la tabla sesiones
async function llenarSesion(idSala) {
    //obtener todas las sesiones que tengasn el mismo id de sala
    const sesiones = await obtenerSesionesPorSala(idSala)
    //crear elementos y añadirselos a la tabla de sesiones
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
        //usar split para acortar la fecha y que solo aparezca YYYY-MM-DD
        const td5 = document.createElement("td");
        td5.textContent = sesion.fecha_hora_inicio
            .replace("T", " ")
            .replace("Z", "")
            .slice(0, 16);

        const td6 = document.createElement("td");
        //crear un boton, añadirle la funcion para que llene los asiento y parasle los atributos para que abra el colapsable de la tabla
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
//funcion para llenar la sala
async function llenarSalas() {
    //obtener todas las salas de la API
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




