function crearEstudiante(nombre, edad) { 
    if (typeof nombre !== 'string' || !nombre.trim()) 
       throw new Error(' arreglo invalido');
    if(Number.isInteger(edad) || edad < 0) 
        throw new Error('edad invalida');       
    return {nombre: nombre.trim(), edad};
}

module.exports = {crearEstudiante}