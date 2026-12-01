const calcularEdad = require('../src/edad');

test('calcula la edad correctamente', () => {
  expect(calcularEdad(2000, 2026)).toBe(26);
});