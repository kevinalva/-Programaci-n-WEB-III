function miFuncion(arreglo) {
    let resultado = {
        pares: [],
        impares: []
    };
for (let i = 0; i < arreglo.length; i++) {
    let numero = arreglo[i];

    // Verificamos si es par o impar
    if (numero % 2 === 0) {
      resultado.pares[resultado.pares.length] = numero; // agregamos al array de pares
    } else {
      resultado.impares[resultado.impares.length] = numero; // agregamos al array de impares
    }
}

return resultado;
}


let obj = miFuncion([1, 2, 3, 4, 5]);
console.log(obj);
