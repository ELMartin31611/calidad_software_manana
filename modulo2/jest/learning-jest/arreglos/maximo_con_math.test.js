const {maximo} = require('./maximo');

describe('maximo con funcion math', () => {
    test('Happy path: [4,9,2,10]', () => {
        expect(maximo([4,9,2,10])).toBe(10);
    }); 

    test('Happy path: [-5,-1]', () => {
        expect(maximo([-5,-1])).toBe(-1);
    }); 

    test('Error path: cadena en lugar de arreglo', () => {
        expect(() => maximo([])).toThrow("arreglo invalido");
        expect(() => maximo("hola")).toThrow("arreglo invalido");
    });
});