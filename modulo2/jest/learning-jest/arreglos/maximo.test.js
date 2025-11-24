const {maximo} = require('./maximo');

describe('maximo', () => {
    test('Happy path: [4,9,2,10] mayor a 10', () => {
        expect(maximo([4,9,2,10])).toBe(10);
    });
    test('Happy path: [ -5, -1,] mayor a -1', () => {
        expect(maximo([-5, -1,])).toBe(-1);
    });
    test('Sad path: arreglo inválido', () => {
        expect(() => maximo([])).toThrow('El arreglo invalido');
        expect(() => maximo('hola')).toThrow('El arreglo invalido');
    }); 
});