const{actualizarEdad} = require('../objetos/actualizarEdad');

describe('actualizar Edad', () => {
    test('Happy path: 30->30', () => {
        const response = actualizarEdad(
            {
                nombre: 'juan',
                edad: 39    
            },60
        )
        expect(response.edad).toBe(60);
    });

    test ('Sad path: persona/ edad invalidos', () => {
        expect(() => actualizarEdad(
            null, 10
        )).toThrow('persona invalida');
        expect(() => actualizarEdad({}, -1))
            .toThrow('edad invalida');
    });
});    
