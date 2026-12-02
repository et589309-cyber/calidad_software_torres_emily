function calcularAutonomiaVuelo(
    energiadisponible, consumoPorMinuto
) {
    const reserva = 15;
    if(energiadisponible <= reserva) {
        return 0;
    }
    const energiaUtilizable = 
    energiadisponible - reserva;
    return Math.floor(
        energiaUtilizable / consumoPorMinuto);
    }
module.exports = { calcularAutonomiaVuelo };