import {describe,it,expect,vi,beforeEach,afterEach } from 'vitest';
import {borrarCompras} from '../js/peticiones_Admin.js';


describe('Comprobar Que la funcion de borrado se ejecuta correctamente',()=>{
    beforeEach(() => {
        vi.stubGlobal('fetch', vi.fn());
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });
    it('Deberia realizar el borrado corractamente y devolver true',async()=>{
        fetch.mockResolvedValueOnce(
            new Response(null, { status: 204 })
        ) 
        const resultado=await borrarCompras(8)

        expect(resultado).toBe(true);
        expect(fetch).toHaveBeenCalledTimes(1);
        expect(fetch).toHaveBeenCalledWith(
            expect.stringMatching(/\/api\/compras\/8\/$/),
            {
                method: 'DELETE'
            });
    });
});

