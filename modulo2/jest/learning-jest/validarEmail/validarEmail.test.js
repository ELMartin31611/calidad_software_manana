const { validarEmail } = require('./validarEmail');

describe('validarEmail', () => {

    test('Happy path: debe devolver false con un email inválido', () => {
        const response = validarEmail('fran.n.d'); // inválido
        expect(response).toBe(false);
    });

    test('Happy path: debe devolver true con un email válido', () => {
        const response = validarEmail('fran.nd@example.com'); // válido
        expect(response).toBe(true);
    });

    test('Sad path: debe lanzar error si no es string', () => {
        expect(() => validarEmail(3455))
            .toThrow('email debe ser string');
    });

});
