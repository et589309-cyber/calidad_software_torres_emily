function calcularEnergiaRestante(energia, gasto, recuperacion) {
  return energia - gasto * recuperacion + 1; // ajusta a tu fórmula
}

module.exports = { calcularEnergiaRestante };