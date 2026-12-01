const { recargarEnergia } = require('../src/recargarEnergia');

test('recargarEnergia', () => {
  const resultado = recargarEnergia(50, 20);
  expect(resultado).toBe(70);
});

test('recargarEnergia con energia actual de 0', () => {
  const resultado = recargarEnergia(0, 30);
  expect(resultado).toBe(30);
});


