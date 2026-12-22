import { describe, it, expect, vi, afterEach } from 'vitest';
import {
    actualizarUsuarioPorId,
    obtenerPeliculasConSesiones
} from '../js/peticiones.js';

const API_BASE_URL = 'https://backend-despliegue-atum.onrender.com/api';

afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe('Tests mockeados de cliente (sin afectar a la BBDD)', () => {
    it('debería actualizar el rol de un usuario a VIP mediante PATCH mockeado', async () => {
        const usuarioVipMock = {
            id: 1,
            nombre: 'Ana',
            apellidos: 'García',
            email: 'ana@ejemplo.com',
            telefono: '600123123',
            rol: 'VIP'
        };

        const fetchMock = vi.fn().mockResolvedValue({
            ok: true,
            json: vi.fn().mockResolvedValue(usuarioVipMock)
        });
        vi.stubGlobal('fetch', fetchMock);

        const resultado = await actualizarUsuarioPorId(1, { rol: 'VIP' });

        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(fetchMock).toHaveBeenCalledWith(`${API_BASE_URL}/usuarios/1/`, {
            method: 'PATCH',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ rol: 'VIP' })
        });
        expect(resultado).toEqual(usuarioVipMock);
    });

    it('debería lanzar un error HTTP 404 al intentar actualizar un usuario inexistente', async () => {
        const fetchMock = vi.fn().mockResolvedValue({
            ok: false,
            status: 404
        });
        vi.stubGlobal('fetch', fetchMock);

        await expect(actualizarUsuarioPorId(999, { rol: 'VIP' }))
            .rejects
            .toThrow('Error HTTP 404');

        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(fetchMock).toHaveBeenCalledWith(`${API_BASE_URL}/usuarios/999/`, expect.objectContaining({
            method: 'PATCH'
        }));
    });

    it('debería obtener las películas con sus sesiones usando datos mockeados', async () => {
        const peliculasMock = [
            {
                id: 1,
                titulo: 'Película de Prueba',
                genero: 'Ciencia Ficción',
                duracion: 120,
                activa: true,
                sesiones: [
                    {
                        id: 10,
                        pelicula: 1,
                        idioma: 'Español',
                        fecha_hora_inicio: '2026-12-22T18:00:00Z'
                    }
                ]
            }
        ];

        const fetchMock = vi.fn().mockResolvedValue({
            ok: true,
            json: vi.fn().mockResolvedValue(peliculasMock)
        });
        vi.stubGlobal('fetch', fetchMock);

        const resultado = await obtenerPeliculasConSesiones();

        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(fetchMock).toHaveBeenCalledWith(`${API_BASE_URL}/peliculas-sesiones/`, {
            method: 'GET',
            headers: { Accept: 'application/json' }
        });
        expect(resultado).toEqual(peliculasMock);
    });
});
