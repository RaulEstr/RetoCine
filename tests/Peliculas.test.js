import { describe, it, expect, vi, afterEach } from 'vitest';
import { obtenerPeliculaPorId } from '../js/peticiones_Admin.js';

afterEach(() => {
    vi.unstubAllGlobals();
});

describe('Obtener Pelicula por ID', () => {

    it('deberia devolver una pelicula que coincida con el ID', async () => {
        const peliculaMock = {
            id: 4,
            titulo: "Cantando en la Cocina",
            genero: "Comedia",
            duracion: 94,
            clasificacion_edad: "7",
            resumen: "Dos hermanos montan un restaurante en familia.",
            imagen: "https://example.com/peliculas/cantando-en-la-cocina.jpg",
            fecha_estreno: "2026-03-05",
            director: "Pablo Ortega",
            activa: true
        };

        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: vi.fn().mockResolvedValue(peliculaMock)
        }));
        const idPelicula = 4;
        const resultado = await obtenerPeliculaPorId(idPelicula);
        expect(resultado).toEqual(peliculaMock);
    });
});

describe('Comprobar Fallos de Pelicula', () => {

    it('Deberia devolver un error si no encuentra la pelicula', async () => {

        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: false,
            status: 404
        }));

        const peliId = "-5";

        await expect(obtenerPeliculaPorId(peliId))
            .rejects.toThrow('Error HTTP 404');
    });
});








