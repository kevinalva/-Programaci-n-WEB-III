//anidamiento de  callbacks
function tarea1(callback) {
  setTimeout(() => {
    console.log("Tarea 1 completada");
    callback();
  }, 1000);
}

function tarea2(callback) {
  setTimeout(() => {
    console.log("Tarea 2 completada");
    callback();
  }, 1000);
}

function tarea3(callback) {
  setTimeout(() => {
    console.log("Tarea 3 completada");
    callback();
  }, 1000);
}

// Anidando callbacks
tarea1(() => {
  tarea2(() => {
    tarea3(() => {
      console.log("Todas las tareas completadas");
    });
  });
});
////////////////////////////////////////
//usando promesas y async y await

function tarea(ms, mensaje) {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log(mensaje);
      resolve();
    }, ms);
  });
}

async function ejecutarTareas() {
  await tarea(1000, "Tarea 1 completada");
  await tarea(1000, "Tarea 2 completada");
  await tarea(1000, "Tarea 3 completada");
  console.log("Todas las tareas completadas");
}

ejecutarTareas();

