//callback
function tareaConCallback(x, callback) {
  setTimeout(() => {
    let resultado = x + 2;
    callback(null, resultado); // primer parámetro es error (null si no hay)
  }, 1000);
}
//promesa
function tareaConPromesa(x) {
  return new Promise((resolve, reject) => {
    tareaConCallback(x, (error, resultado) => {
      if (error) {
        reject(error);
      } else {
        resolve(resultado);
      }
    });
  });
}

// Uso de la promesa
tareaConPromesa(5)
  .then(res => console.log("Resultado:", res)) // 7
  .catch(err => console.log("Error:", err));

