//promesa
function promesaEjemplo() {
  return new Promise(resolve => {
    setTimeout(() => resolve("¡Éxito desde la promesa!"), 1000);
  });
}
//callback
function promesaACallback(callback) {
  promesaEjemplo()
    .then(resultado => {
      callback(null, resultado); // primer parámetro para errores (null si no hay)
    })
    .catch(error => {
      callback(error); // si hay error, se pasa al callback
    });
}

// Uso del callback
promesaACallback((err, res) => {
  if (err) {
    console.log("Ocurrió un error:", err);
  } else {
    console.log(res); // ¡Éxito desde la promesa!
  }
});

