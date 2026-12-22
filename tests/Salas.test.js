import {describe,it,expect} from 'vitest';
import {obtenerSalaPorId} from '../js/peticiones_Admin.js';

describe('Obtener Peliculas por ID',()=>{
    it('deberia devolver una sala que coincida con ID pasado como parametro',async()=>{
        const idSala="3";
        const resultado= await obtenerSalaPorId(idSala)

        expect(resultado).toEqual({
            "id": 3,
            "numero": 3,
            "nombre": "Sala 3 - Pequeña",
            "tipo": "2D"
        });
    });
});