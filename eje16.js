//promesas
function sumaDos(x) {
  return new Promise(resolve => {
    setTimeout(() => resolve(x + 2), 1000);
  });
}

// Uso con promesas
sumaDos(5)
  .then(res1 => {
    console.log("Resultado 1:", res1); // 7
    return sumaDos(res1);
  })
  .then(res2 => {
    console.log("Resultado 2:", res2); // 9
  })
  .catch(err => console.log(err));
//migrando a async/await
function sumaDos(x) {
  return new Promise(resolve => {
    setTimeout(() => resolve(x + 2), 1000);
  });
}

async function main() {
  try {
    let res1 = await sumaDos(5);
    console.log("Resultado 1:", res1); // 7

    let res2 = await sumaDos(res1);
    console.log("Resultado 2:", res2); // 9
  } catch (err) {
    console.log(err);
  }
}

// Ejecutamos la función
main();
