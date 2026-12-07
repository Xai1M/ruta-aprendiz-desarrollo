// en esta hoja voy a poner ejercicios asincrónicos
//1 basico de setTimeout
console.log("1. Inicio");

setTimeout(() => {
  console.log("2. Proceso terminado (después de 2 segundos)");
}, 2000);

console.log("3. Fin");

//2 verificación de usuario con promesas
function verificarUsuario(usuario) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (usuario === "admin") {
        resolve("Acceso concedido");
      } else {
        reject("Acceso denegado");
      }
    }, 1500);
  });
}
verificarUsuario("admin")
  .then((mensaje) => console.log("Éxito:", mensaje))
  .catch((error) => console.error("Error:", error));

//3 login asincrónico con async/await
async function iniciarSesion(usuario) {
  console.log("Verificando credenciales...");
  try {
    const respuesta = await verificarUsuario(usuario);
    console.log("Éxito:", respuesta);
  } catch (error) {
    console.error("Error:", error);
  }
}

iniciarSesion("invitado");

// 4 API asincrónica con fetch
async function obtenerDatos() {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const datos = await respuesta.json();
    console.log("Datos obtenidos:", datos);
  } catch (error) {
    console.error("Error al obtener datos:", error);
  }
}

obtenerDatos();
console.log("Solicitud de datos enviada, esperando respuesta...");

//5 Ejemplo de Promise.all
const promesa1 = new Promise((resolve) => setTimeout(() => resolve("Resultado 1"), 1000));
const promesa2 = new Promise((resolve) => setTimeout(() => resolve("Resultado 2"), 2000));
const promesa3 = new Promise((resolve) => setTimeout(() => resolve("Resultado 3"), 1500));

Promise.all([promesa1, promesa2, promesa3])
  .then((resultados) => {
    console.log("Todos los resultados:", resultados);
  })
  .catch((error) => {
    console.error("Error en alguna promesa:", error);
  }); 
  async function obtenerDosUsuarios() {
  try {
    // Ambas peticiones arrancan al mismo tiempo
    const usuarios = await Promise.all([
      obtenerUsuario(1),
      obtenerUsuario(2)
    ]);
    console.log("Usuarios descargados:", usuarios);
  } catch (error) {
    console.error("Falló una de las descargas:", error);
  }
}

//asincronico pizza 
async function pedirPizzas() {
  console.log("Pidiendo la pizza");
  const pizza = await traerPizzas();   
  console.log("Llegaron las pipsas:", pizza);
}

function traerPizzas() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("pizza de pepperoni"), 2000);
  });
}

console.log("Mientras tanto, pongo la mesa");
pedirPizzas();
