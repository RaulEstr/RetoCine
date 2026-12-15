import {obtenerUsuarios, obtenerUsuarioPorId} from '../js/peticiones.js'; 
const cuerpoTabla = document.getElementById("cuerpo");

async function llenarTabla(){
    try {
      const usuarios= await obtenerUsuarios();
        usuarios.forEach(users => {
            const fila= `
                <tr>
                    <td>${users.id}</td>
                    <td>${users.nombre} </td>
                    <td>${users.apellidos}</td>
                    <td>${users.email}</td>
                    <td>${users.telefono}</td>
                    <td>${users.rol}</td>
                </tr>
            `;
            cuerpoTabla.innerHTML+=fila;
        });  
    } catch (error) {
        console.error("No se ha podido consultar la API:", error.message);
    }
    
}

llenarTabla();





