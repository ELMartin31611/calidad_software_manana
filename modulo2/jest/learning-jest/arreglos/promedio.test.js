const {promedio} = require('./promedio');

describe('promedio', () => {
    test('Happy path: [4,9,2,10]', () => {
        expect(promedio([4,9,2,10])).toBe(6.25);
    });
    test('Happy path: [-5,-1]', () => {
        expect(promedio([-5,-1])).toBe(-3);
    });
    test('Sad path: arreglo invalido', () => {
        expect(() => promedio([])).toThrow("arreglo invalido");
        expect(() => promedio("normal")).toThrow("arreglo invalido");
    });
});