const {ejercicio} = require('./ejercicio');

describe('ejercicio', () => {
    test('Happy path: [15, 22, 18, 14, 30]', () => {
        expect(ejercicio([15, 22, 18, 14, 30])).toEqual([22, 18, 30]);
    });
    test('Happy path: [17, 16, 19, 20]', () => {
        expect(ejercicio([17, 16, 19, 20])).toEqual([19, 20]);
    }
    );
    test('Error path: cadena en lugar de arreglo', () => {
        expect(() => ejercicio([])).toThrow("arreglo invalido");
        expect(() => ejercicio("normal")).toThrow("arreglo invalido");
    });
});