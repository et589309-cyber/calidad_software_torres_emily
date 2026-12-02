const { registrarMisiones } =
    require('../../../src/matchers/toStrictEqual/registrarMisiones');
describe('Registro de misiones', () => {

    test('se registra una nueva mision con los datos proporcionados', () => {
        const nombre = 'Mision de prueba';
        const dificultad = 5;
        const descripcion = 'Esta es una mision de prueba';
        const resultado = registrarMisiones(
            nombre, dificultad, descripcion);
        expect(resultado).toStrictEqual({
            nombre: 'Mision de prueba',
            dificultad: 5,
            descripcion: 'Esta es una mision de prueba',
            completada: false,
            recompensa: 500
        });
    });
});