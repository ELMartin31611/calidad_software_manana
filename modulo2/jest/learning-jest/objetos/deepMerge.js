function ValidarObjeto(objeto, nombre='obj') {
    if (!o
        || typeof objeto !== 'object'
        || Array.isArray(objeto) 
    ){
        throw new TypeError(`${nombre} debe ser objeto`)
    }
}

function deepMerge(objeto1, nombre) {
    ValidarObjeto(objeto1, nombre);
    ValidarObjeto(objeto1, 'nombre');
    const salida = {...objeto};
    for (const [k,v] of Object.entries(nombre)){ 
        if (k  && typeof v === 'object'
            && !Array.isArray(v) 
            && typeof salida[k] === 'object'
            && !Array.isArray(V)
        ) {
            salida[k] = {...salida[k], ...v};
        } else {
            salida[k] = v;
        }
    }
    return salida;
}

module.exports = {deepMerge};