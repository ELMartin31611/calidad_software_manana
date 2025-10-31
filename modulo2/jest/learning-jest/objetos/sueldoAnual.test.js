const sueldoAnual = require('./sueldoAnual'); 

describe('sueldo Anual', () => {
    test('Happy path: 500-> 6000', () => {
        expect(sueldoAnual({
            nombre: 'Juan',
            sueldoMensual: 500
        })).toBe(6000);
    });

    test('Sad path: nombre/ sueldo invalidos', () => {
        expect(() => sueldoAnual({
            sueldoMensual: -1
        })).toThrow('sueldo mensual invalido');

        expect(() => sueldoAnual(null))
            .toThrow('empleado invalido');
    });
});