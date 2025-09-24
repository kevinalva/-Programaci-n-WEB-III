function miFuncion(cadena) {
  let inicio = 0;
  let fin = cadena.length - 1;

  while (inicio < fin) {
    if (cadena[inicio] !== cadena[fin]) {
      return false; // si algún carácter no coincide, no es palíndromo
    }
    inicio++;
    fin--;
  }

  return true; // si pasó todas las comparaciones, es palíndromo
}

// Ejemplos
let band1 = miFuncion("oruro");
console.log(band1); // true

let band2 = miFuncion("hola");
console.log(band2); // false
