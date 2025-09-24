function sumaDos(x) {
  return new Promise(resolve => {
    resolve(x + 2);
  });
}

sumaDos(5)
  .then(res => sumaDos(res))
  .then(res => sumaDos(res))
  .then(res => console.log(res)); // 11
