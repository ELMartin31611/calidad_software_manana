function calcularPropina(cuenta, porcentajePropina) {
    if (cuenta <= 0)
        throw new TypeError('cuenta invalida');

    if (porcentajePropina < 0 || porcentajePropina > 100)
        throw new TypeError('porcentajePropina invalida');

    const propina = cuenta * (porcentajePropina / 100);
    const totalPagar = cuenta + propina;

    return { 
        cuenta,
        propina,
        totalPagar
    };
}

module.exports = { calcularPropina };
