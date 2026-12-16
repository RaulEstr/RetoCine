import {describe,it,expect} from 'vitest';
import {obtenerPeliculaPorId} from '../js/peticiones.js';

describe('Obtener Peliculaa por ID',()=>{

    it('deberia devolver una pelicula que coincida con el ID',async ()=>{
        const idPelicula= "4"
        const resultado= await obtenerPeliculaPorId(idPelicula);

        expect(resultado).toEqual({
            "id": 4,
            "titulo": "Cantando en la Cocina",
            "genero": "Comedia",
            "duracion": 94,
            "clasificacion_edad": "7",
            "resumen": "Dos hermanos montan un restaurante en familia.",
            "imagen": "https://example.com/peliculas/cantando-en-la-cocina.jpg",
            "fecha_estreno": "2026-03-05",
            "director": "Pablo Ortega",
            "activa": true
        });
    });
});

describe('Comprobar Fallos de Pelicula',()=>{
    it('Deberia devolver un error si no encuentra el usuario',async()=>{
        const peliId="-5"

        await expect(obtenerPeliculaPorId(peliId)).rejects.toThrow(`Error HTTP 404`);

    });
});

describe('',()=>{
    it('',async()=>{


        expect()

    });
});








