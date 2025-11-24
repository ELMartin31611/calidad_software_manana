const {enMayusculas} = require('./enMayusculas');

describe('En Mayusculas', () => {
    test('happy path: JEST ', () => {
        const response = enMayusculas('jest')
        expect (response).toBe('JEST');
    });

    test('sad path:ERROR', 
        () => {
            expect(() => enMayusculas(null
            )).toThrow('texto invalido');
            expect(() => enMayusculas(123))
                .toThrow('texto invalido');
        });
});                