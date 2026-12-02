const { automatizarMisionesHulk } = 
    require('../../../src/matchers/toBeTruthy/automatizarMisionesHulk');
describe('Automatizacion de misiones de Hulk', () => {

    test('Hulk puede automatizar misiones', () => {
        const energia = 60;
        const controlEmocional = 60;
        const lesionado = false;
        const resultado = automatizarMisionesHulk(
            energia, controlEmocional, lesionado);
        expect(resultado).toBeTruthy();
    });
});    