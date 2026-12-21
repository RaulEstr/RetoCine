import {obtenerCompras,obtenerEntradasCompra,borrarCompras} from '../js/peticiones_Admin.js'; 
const cuerpo=document.getElementById("cuerpoCompra");
const tabalEntradas=document.getElementById("entradasComp");
const cuerpoEntradas=document.getElementById("cuerpoEntradas");

async function llenarEntradas(idcompra) {
    const entradasCompra = await obtenerEntradasCompra(idcompra);
    
    entradasCompra.forEach(entr => {
        //crear fila
        const fila = document.createElement("tr");
        //crear apartado para ID
        const tdId = document.createElement("td");
        tdId.textContent= `${entr.id}`;
        //crear apartado para ID del asiento
        const tdIdA = document.createElement("td");
        tdIdA.textContent= `${entr.asiento}`;
        //crear apartado para ID del usuario
        const tdIdU = document.createElement("td");
        tdIdU.textContent= `${entr.sesion}`;
        //crear apartado para precio de la entrada
        const tdPrecio = document.createElement("td");
        tdPrecio.textContent= `${entr.precio_final} €`;

        fila.appendChild(tdId);
        fila.appendChild(tdIdA);
        fila.appendChild(tdIdU);
        fila.appendChild(tdPrecio);

        cuerpoEntradas.appendChild(fila);
    });
}


async function llenarCompras() {
    try {
        const compras = await obtenerCompras();

        compras.forEach(compra => {

            // Crear la fila
            const fila = document.createElement("tr");

            // Crear las celdas
            const tdId = document.createElement("td");
            tdId.textContent = compra.id;

            const tdFecha = document.createElement("td");
            tdFecha.textContent = compra.fecha_compra.split("T")[0];

            const tdPrecio = document.createElement("td");
            tdPrecio.textContent = `${compra.precio_total} €`;

            const tdUsuario = document.createElement("td");
            tdUsuario.textContent = `Usuario: ${compra.usuario}`;

            // Crear celda del botón
            const tdDetalles = document.createElement("td");

            const boton = document.createElement("button");
            boton.classList.add("btn", "btn-primary");
            boton.textContent = "Detalles";
            boton.setAttribute("data-bs-toggle", "collapse");
            boton.setAttribute("data-bs-target", "#entradasComp");
            boton.setAttribute("aria-expanded", "false");
            boton.setAttribute("aria-controls", "entradasComp");
            boton.addEventListener("click",()=>{llenarEntradas(compra.id)});

            const btnDelete=document.createElement("button");
            btnDelete.classList.add("btn", "btn-danger");
            btnDelete.classList.add("mx-3");

            btnDelete.innerText= "Borrar";
            btnDelete.addEventListener("click",async()=>{await borrarCompras(`${compra.id}`)});

            // Añadir botón a su celda
            tdDetalles.appendChild(boton);
            tdDetalles.appendChild(btnDelete)

            // Añadir celdas a la fila
            fila.appendChild(tdId);
            fila.appendChild(tdFecha);
            fila.appendChild(tdPrecio);
            fila.appendChild(tdUsuario);
            fila.appendChild(tdDetalles);

            // Añadir fila a la tabla
            cuerpo.appendChild(fila);
        });

    } catch (error) {
        console.error("No se ha podido consultar la API:", error.message);
    }
}

llenarCompras();
