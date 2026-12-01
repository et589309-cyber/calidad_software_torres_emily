const { calcularEnergiaRestante } = require('../src/energia');

test('calcularEnergiaRestante', () => {
  const resultado = calcularEnergiaRestante(100, 5, 10);
  expect(resultado).toBe(51);
});


test('calcula la energia de una mision normal', () => {
  const resultado = calcularEnergiaRestante(100, 3, 15);
  expect(resultado).toBe(56);
});

test('calcular la energia de una mision de reconocimiento', () => {
  const resultado = calcularEnergiaRestante(100, 2, 20);
  expect(resultado).toBe(61);
});

test('calcular la energia de una mision de rescate', () => {
  const resultado = calcularEnergiaRestante(100, 4, 12);
 expect(resultado).toBe(53);
});
