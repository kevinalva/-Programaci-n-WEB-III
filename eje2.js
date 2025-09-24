function miFuncion(cadena) {
  let invertida = "";
  for (let i = cadena.length - 1; i >= 0; i--) {
    invertida += cadena[i];
  }

  return invertida;
}

let cad = miFuncion("aeiou");
console.log(cad); // dcba
