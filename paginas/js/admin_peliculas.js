import {obtenerPeliculas,obtenerPeliculaPorId,borrarPelicula} from '../js/peticiones.js'
//obetener el contenedor donde iran la peliculas
const contenedor = document.getElementById("contenerPeliculas");

async function llenarPeliculas() {
    const peliculas= await obtenerPeliculas();
    peliculas.forEach(peli => {
        let identificador= `${peli.id}`;
        // const fila=`
        //     <article class='col-5 col-md-3 m-md-2 border border-dark'>
        //         <h3>${peli.titulo}</h3>
        //         <img src="https://m.media-amazon.com/images/M/MV5BNWIyNmU5MGYtZDZmNi00ZjAwLWJlYjgtZTc0ZGIxMDE4ZGYwXkEyXkFqcGc@._V1_QL75_UY562_CR1,0,380,562_.jpg"
        //         alt="pelicula" class="rounded img-thumbnail">
        //         <p>${peli.resumen}</p>
        //         <p>${peli.genero}</p>
        //         <p>${peli.duracion} minutos</p>
        //         <button class="btn btn-info">MODIFICAR</button>
        //     </article>
        // `;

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
        btnBorrar.addEventListener("click",()=>{borrarPelicula(identificador)});
        
        article.append(
        titulo,
        img,
        resumen,
        genero,
        duracion,
        btnModificar,
        btnBorrar
        );
        contenedor.append(article)
        // contenedor.innerHTML+=fila
    });

}
llenarPeliculas();
// Usar un dialog y asignale un formulario para las modificaciones





