//segunda pagina de ejercicios de asincronías
//ejemplo de fetch con async await
async function obtenerUsuario(id) {
  try {
    const respuesta = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!respuesta.ok) {
      throw new Error("Error al obtener el usuario");
    }
    const usuario = await respuesta.json();
    return usuario;
  } catch (error) {
    console.error("Error en la petición:", error);
  }
} 
//callback basico con ciclo
function contarConCallback(cantidad, callback) {
  let resultado = [];
  for (let i = 1; i <= cantidad; i++) {
    resultado.push(i * 2);
  }
  setTimeout(function () {
    callback(resultado);
  }, 1000);
}
contarConCallback(5, function (datos) {
  console.log("terminado:", datos);
});
console.log("no se que poner aca xd");

//ejemplo de promesas
function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function obtenerDatosConPromesa() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject(new Error("No se pudieron obtener los datos"));
        return;
      }
      const datos = { nombre: "Juan", edad: 30 };
      resolve(datos);
    }, 1500);
  });
}

obtenerDatosConPromesa()
  .then((datos) => {
    console.log("Datos obtenidos con promesa:", datos);
  })
  .catch((error) => {
    console.error("Error al obtener datos con promesa:", error.message);
  });

async function obtenerDatosConAsyncAwait() {
  for (let i = 1; i <= 3; i++) {
    try {
      const datos = await obtenerDatosConPromesa();
      console.log("Vuelta", i, "-> async/await:", datos);
    } catch (error) {
      console.error("Error en la vuelta", i, ":", error.message);
    }
  }
}

obtenerDatosConAsyncAwait();
console.log("Solicitud de datos enviada, esperando respuesta...");

async function ejecutarPromiseAll() {
  const promesas = [];

  for (let i = 1; i <= 3; i++) {
    promesas.push(
      new Promise((resolve) => {
        setTimeout(() => resolve("Resultado " + i), i * 500);
      })
    );
  }

  try {
    const resultados = await Promise.all(promesas);
    console.log("Resultados de Promise.all:", resultados);
  } catch (error) {
    console.error("Error en Promise.all:", error.message);
  }
}

ejecutarPromiseAll();

async function ejecutarEnSerie() {
  const inicio = Date.now();

  for (let i = 1; i <= 3; i++) {
    await esperar(500);
    console.log("En serie, vuelta", i);
  }

  console.log("En serie tardé", Date.now() - inicio, "ms");
}

ejecutarEnSerie();

// ciclo que espera a varios a la vez
async function esperarTodos() {
  let promesas = [];
  for (let i = 1; i <= 3; i++) {
    promesas.push(esperar(i * 500).then(function () {
      return "Tarea " + i + " lista";
    }));
  }
  const resultados = await Promise.all(promesas);
  console.log(resultados);
}
esperarTodos();

//
async function sumarPocoAPoco(numeros) {
  let total = 0;
  for (const numero of numeros) {
    await esperar(300);
    total = total + numero;
    console.log("Voy en:", total);
  }
  return total;
}
async function main() {
  const total = await sumarPocoAPoco([10, 20, 30]);
  console.log("Total final:", total);
}
main();
