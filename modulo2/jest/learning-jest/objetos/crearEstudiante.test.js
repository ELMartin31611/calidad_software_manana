const {crearEstudiante} = require('./crearEstudiante');

describe('crearEstudiante', () => { 
    test ('Happy path:', () => {
        expect(crearEstudiante(Maria, 17)).toBe({
            nombre: 'Maria', 
            edad: 17
        });
    });
    test('Sad path: nombre/ edad invalidos', () => {
        expect(() => crearEstudiante('ANA', 20)).toThrow('nombre invalido');
        expect(() => crearEstudiante('', -1)).toThrow('edad invalido');
        
    });
});