const {sumaHasta} = require ('./sumaHasta');

describe('sumaHasta', ()=> {
    test ('Happy path: numero 5 suma es', () => {
        expect(sumaHasta(5)).toBe(15); 
    });


    test ('Happy path: numero 1 suma es', () => {
        expect(sumaHasta(1)).toBe(1); 
    });


    test ('Sad path: numero  inválida', () => {
        expect(()=>sumaHasta(-10)).toThrow('numero inválida');
        expect(()=>sumaHasta('19')).toThrow('numero inválida');
        expect(()=>sumaHasta(2.5)).toThrow('numero inválida');
    });
    

});