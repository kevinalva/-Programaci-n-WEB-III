function sumaDos(x) {
  return new Promise(resolve => {
    setTimeout(() => resolve(x + 2), 1000);
  });
}

sumaDos(5)
  .then(res => {
    console.log("Resultado 1:", res); // 7
    return sumaDos(res);
  })
  .then(res => {
    console.log("Resultado 2:", res); // 9
    return sumaDos(res);
  })
  .then(res => {
    console.log("Resultado 3:", res); // 11
  });

/////////////////
//usando async/await
function sumaDos(x) {
  return new Promise(resolve => setTimeout(() => resolve(x + 2), 1000));
}

async function main() {
  let res1 = await sumaDos(5);
  console.log("Resultado 1:", res1);

  let res2 = await sumaDos(res1);
  console.log("Resultado 2:", res2);

  let res3 = await sumaDos(res2);
  console.log("Resultado 3:", res3);
}

main();

