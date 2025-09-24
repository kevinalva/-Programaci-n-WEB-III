// Creamos la promesa
function miPromesa() {
  return new Promise(function(resolve, reject) {
    // Usamos setTimeout para simular 3 segundos de espera
    setTimeout(function() {
      resolve("¡Éxito! Han pasado 3 segundos.");
    }, 3000);
  });
}

// Ejemplo de uso
miPromesa().then(function(mensaje) {
  console.log(mensaje);
});
