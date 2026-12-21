import {describe,it,expect} from 'vitest';
import {borrarCompras} from '../js/peticiones_Admin.js';


describe('Comprobar Que la funcion de borrado se ejecuta correctamente',()=>{
    it('Deberia realizar el borrado corractamente y devolver true',async()=>{
        const compraId="8"
        const borrarCompras=vi.fn().mockResolveValue(true);
        const resultado=await borrarCompras(compraId)

        expect(resultado).toBeTruthy();
        expect(borrarCompras).toHaveBeenCalled();
        expect(borrarCompras).toHaveBeenCalledWith(compraId);
        expect(borrarCompras).toHaveBeenCalledTimes(1);
    });
});

