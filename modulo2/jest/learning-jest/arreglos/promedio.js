function promedio (arreglos) {
    if (!Array.isArray(arreglos) || arreglos.length === 0) 
        throw new Error("arreglo invalido");
    let suma=0;
    let indice=0;
    for (let i=0; i<arreglos.length; i++) {
        suma += arreglos[i];
        indice++;
    }
    return suma/arreglos.length;

}
module.exports = { ejercicios};