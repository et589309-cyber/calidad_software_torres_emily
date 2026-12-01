const { costoTotalCombustible } = require('../src/costoTotalCombustible');

test('calcula el costo total con impuesto', () => {
  
  const resultado = costoTotalCombustible(10, 2, 0.1);
  expect(resultado).toBeCloseTo(22);
});

test('con impuesto 0 el total es igual al subtotal', () => {
  const resultado = costoTotalCombustible(5, 3, 0);
  expect(resultado).toBe(15);
});

test('con cantidad 0 el total es 0', () => {
  const resultado = costoTotalCombustible(0, 4, 0.12);
  expect(resultado).toBe(0);
});

test('calcula con impuesto del 12%', () => {
 
  const resultado = costoTotalCombustible(100, 1.5, 0.12);
  expect(resultado).toBeCloseTo(168);
});
