import { describe, it, expect, vi, afterEach } from 'vitest';
import { obtenerSalaPorId } from '../js/peticiones_Admin.js';

afterEach(() => {
    vi.unstubAllGlobals();
});
describe('Obtener Sala por ID', () => {
    it('deberia devolver una sala que coincida con el ID pasado como parametro', async () => {
        const salaMock = {
            id: 3,
            numero: 3,
            nombre: "Sala 3 - Pequeña",
            tipo: "2D"
        };
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: vi.fn().mockResolvedValue(salaMock)
        }));
        const idSala = "3";
        const resultado = await obtenerSalaPorId(idSala);
        expect(resultado).toEqual(salaMock);
    });
});
