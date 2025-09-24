function miFuncion(arreglo) {
    // Inicializamos mayor y menor con el primer elemento
    let mayor = arreglo[0];
    let menor = arreglo[0];

    // Recorremos el arreglo
    for (let i = 1; i < arreglo.length; i++) {
        let numero = arreglo[i];

        if (numero > mayor) {
        mayor = numero;
        }
        if (numero < menor) {
        menor = numero;
        }
    }

  // Retornamos el objeto con los valores
return { mayor: mayor, menor: menor };
}

// Ejemplo de uso
let obj = miFuncion([3, 1, 5, 4, 2]);
console.log(obj); // { mayor: 5, menor: 1 }
