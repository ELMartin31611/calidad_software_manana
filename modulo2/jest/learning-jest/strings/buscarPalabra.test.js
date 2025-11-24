const {buscarPalabra} = require('./buscarPalabra');

describe('buscar palabra', () => {
    test('happy path: buscar palabra ', () => {
        const response = buscarPalabra(
            'Hola mundo Jest', 'Jest'
        )
        expect(response).toBe(true);
        const response2 = buscarPalabra(
            'Hola mundo Jest', 'Jesty'
        )
        expect(response2).toBe(false);
    });

   
   
    test('sad path:ERROR', 
        () => {
            expect(() => buscarPalabra(null,'jest'
            )).toThrow('frase invalido');
            expect(() => buscarPalabra('',123))
                .toThrow('frase invalido');
        });
});                

