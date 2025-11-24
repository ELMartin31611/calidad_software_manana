function contarPalabras(texto) {
    
    if (typeof texto !== 'string' || texto.trim() === '') {
        throw new TypeError("texto invalido");
    }


    return texto.trim().split(/\s+/).length;
}

module.exports = { contarPalabras };
