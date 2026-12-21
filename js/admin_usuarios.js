import {obtenerUsuarios, obtenerUsuarioPorId} from '../js/peticiones_Admin.js'; 
const cuerpoTabla = document.getElementById("cuerpo");
//funcion para llenar la tabla de susarios
async function llenarTabla(){
    try {
        //obtener todos los usuarios
      const usuarios= await obtenerUsuarios();
      //recorrer todos los usuarios y crear un valor con formato HTML co la informacion de los usuarios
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
            //añadirle la variable con la informacion del usuario al contenedor del HTML
            cuerpoTabla.innerHTML+=fila;
        });  
    } catch (error) {
        console.error("No se ha podido consultar la API:", error.message);
    }
    
}
//Ejecutar la funcion para que se llene automaticamente
llenarTabla();





