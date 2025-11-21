const {contarPalabras} = require('../objetos/contarPalabras');

describe('contar Palabras', () => {
    test ('Happy Path: Hola mundo jest ->3', () => {
        const response = contarPalabras(
            'Hola mundo jest'
        )
        expect(response).toBe(3);
    });

    test('sad path: ERROR', 
        () => {
            expect(() => contarPalabras(null
            )).toThrow('texto invalido');
            expect(() => contarPalabras(''))
                .toThrow('texto invalido');
        });    
});
