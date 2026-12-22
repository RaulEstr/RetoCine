import {obtenerPeliculas,obtenerPeliculaPorId,borrarPelicula,modificarPeliculaPorId,aniadirPelicula} from '../js/peticiones_Admin.js'
//obetener el contenedor donde iran la peliculas
const contenedor = document.getElementById("contenerPeliculas");
const ventanaModal = document.getElementById("dialogo");
const formularioModal=document.getElementById("formulario");
const miToast=document.getElementById("miToast");
const cuerpoToast= document.getElementById("cuerpoToast")
const botonAniadir= document.getElementById("aniadirBoton");
const dialogocrear= document.getElementById("dialogCrearPelicula");
const btnsubmit= document.getElementById("btnsubmit");

//llenar las peliculas 
llenarPeliculas();
//añadir eventos a los botones para que muestren el formulario para añadir y el submit para subir las peliculas
botonAniadir.addEventListener("click",()=>{dialogocrear.showModal()})
btnsubmit.addEventListener("click",aniadirPeliculaABase);
document.getElementById("btnCancelar").addEventListener("click", () => {
        document.getElementById("dialogCrearPelicula").close();
    });
//funcion para añadir peliculas a la API
async function aniadirPeliculaABase() {
    try {
        //obtener el formulario
        const formularioCrear=document.getElementById("formCrearPelicula");
        //crear variable con los datos introducirdos por el admin
        const nuevPelicula= {
            titulo: formularioCrear.elements["titulo"].value,
            genero: formularioCrear.elements["genero"].value,
            duracion: Number(formularioCrear.elements["duracion"].value),
            clasificacion_edad: formularioCrear.elements["clasificacion_edad"].value,
            resumen: formularioCrear.elements["resumen"].value,
            imagen: formularioCrear.elements["imagen"].value,
            fecha_estreno: formularioCrear.elements["fecha_estreno"].value,
            director: formularioCrear.elements["director"].value,
            activa: formularioCrear.elements["activa"].checked
        };
        //añadir los nuevos datos a la API
        await aniadirPelicula(nuevPelicula);
        //cambiar el texto del dialog para avisar que la pelicula se ah añadido con exito
        cuerpoToast.innerText="Pelicula añadida con exito a la Base de datos"
        const instanciToast= bootstrap.Toast.getOrCreateInstance(miToast);
        instanciToast.show();
    } catch (error) {
        cuerpoToast.innerText="Parece que ah ocurrido un Error"
        const instanciToast= bootstrap.Toast.getOrCreateInstance(miToast);
        instanciToast.show();
    }  
}


async function dialogModificador(id){

    const pelicula= await obtenerPeliculaPorId(id);
    //escribitr en el formulario los valor que tiene en la base de datos asi es mas facil modificarlos
    formularioModal.elements["titulo"].value=pelicula.titulo
    formularioModal.elements["resumen"].value=pelicula.resumen
    formularioModal.elements["genero"].value=pelicula.genero
    formularioModal.elements["duracion"].value=pelicula.duracion   
}


ventanaModal.addEventListener("close",()=>{

    try {
        if(ventanaModal.returnValue==="ok"){
            //guardar los valores del formulario
            //crear en body de lo que se va a enviar al patch
            const modificacion={
                titulo: formularioModal.elements["titulo"].value,
                resumen: formularioModal.elements["resumen"].value,
                genero: formularioModal.elements["genero"].value,
                duracion: Number(formularioModal.elements["duracion"].value)
            };
            //console.log(modificacion);
            //console.log(JSON.stringify(modificacion));
            //obtener el id de la pelicula que esta sindo modificada
            const idModificado=formularioModal.elements["identificador"].value;
            //enviarle a la funcion el if y el body de lo que tiene que modificar
            const mod= modificarPeliculaPorId(idModificado,modificacion);

            const instanciToast= bootstrap.Toast.getOrCreateInstance(miToast);
            location.reload();
            instanciToast.show();
            
            //console.log(formularioModal.elements["identificador"].value)

        }
    } catch (error) {
        cuerpoToast.innerText="Parece que ah ocurrido un Error"
        const instanciToast= bootstrap.Toast.getOrCreateInstance(miToast);
        instanciToast.show();
    }  
});


async function llenarPeliculas() {
    const peliculas= await obtenerPeliculas();
    peliculas.forEach(peli => {
        let activo=`${peli.activa}`;
        
            let identificador= `${peli.id}`;
    
            //crear articulo
            const article = document.createElement('article');
            article.classList.add('col-5', 'col-md-3', 'm-md-2', 'border', 'border-dark');
            //crear titulo
            const titulo = document.createElement('h3');
            titulo.textContent = `${peli.titulo}`;
            //crear imagen
            const img = document.createElement('img');
            img.src = "https://m.media-amazon.com/images/M/MV5BNWIyNmU5MGYtZDZmNi00ZjAwLWJlYjgtZTc0ZGIxMDE4ZGYwXkEyXkFqcGc@._V1_QL75_UY562_CR1,0,380,562_.jpg";
            img.alt = "pelicula";
            img.classList.add('rounded', 'img-thumbnail');
            //crear resumen
            const resumen = document.createElement('p');
            resumen.textContent = `${peli.resumen}`;
            //crear genero
            const genero = document.createElement('p');
            genero.textContent = peli.genero;
            //crear duracion
            const duracion = document.createElement('p');
            duracion.textContent = `${peli.duracion} minutos`;
            //crear boton de modificar
            const btnModificar = document.createElement('button');
            btnModificar.textContent = 'MODIFICAR';
            btnModificar.classList.add('btn', 'btn-info');
            //crear boton para borrar
            const btnBorrar = document.createElement('button');
            btnBorrar.textContent = 'BORRAR';
            btnBorrar.classList.add('btn', 'btn-danger');
            //asignarle la funcion de borrar al boton
            btnBorrar.addEventListener("click", async ()=>{await borrarPelicula(identificador)});
            //asignarle al boto modificar primero darle el valor del id al input oculto de "identificador", luego asignale los valores originales al formulario y por ultimo enseñar la ventana
            btnModificar.addEventListener("click", ()=>formularioModal.elements["identificador"].value=identificador)
            btnModificar.addEventListener("click",()=>dialogModificador(identificador))
            btnModificar.addEventListener("click",()=>ventanaModal.showModal())
            //Añadir los valores al articulo
            article.append(
            titulo,
            img,
            resumen,
            genero,
            duracion,
            btnModificar,
            btnBorrar
            );
            //añadir el articulo al contenedor
            contenedor.append(article)
        
    });
}


