const { calcularPropina } = require('./propina');

describe('Calcular Propina', () => {
    test('Happy path: calcular total correctamente', () => {
        const valorEsperado = { cuenta: 10, propina: 1.5, totalPagar: 11.5 };
        const resultado = calcularPropina(10, 15);
        expect(resultado).toEqual(valorEsperado);
    });

    test('Sad path : valores de ingreso invalidos', () => {
        expect(() => calcularPropina(0, 12)).toThrow('cuenta invalida');
        expect(() => calcularPropina(133, -2)).toThrow('porcentajePropina invalida');
    });
});
