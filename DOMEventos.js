// hoja donde miro algunas cosas de DOM y eventos
//1. Cambiar el color de fondo al hacer clic en un botón
const botonColor = document.getElementById("botonColor");
botonColor.addEventListener("click", () => {
  document.body.style.backgroundColor = "lightblue";
});

//2. Mostrar un mensaje al pasar el mouse sobre un elemento
const mensajeElemento = document.getElementById("mensajeElemento");
mensajeElemento.addEventListener("mouseover", () => {
  mensajeElemento.textContent = "¡Hola! Has pasado el mouse sobre mí.";
});
mensajeElemento.addEventListener("mouseout", () => {
  mensajeElemento.textContent = "Pasa el mouse sobre mí.";
});

//3. Validar un formulario al enviarlo
const formulario = document.getElementById("formulario");
formulario.addEventListener("submit", (event) => {
  event.preventDefault();
  const nombre = document.getElementById("nombre").value;
  if (nombre.trim() === "") {
    alert("Por favor, ingresa tu nombre.");
  } else {
    alert(`¡Hola, ${nombre}! Gracias por enviar el formulario.`);
  }
});
// 4. boton html |
//           v 
//<button id="btn-guardar">Guardar cambios</button>
//<p id="mensaje"></p>


//5. busqueda javascript y despues busqueda html en comentario
const form = document.getElementById("form-busqueda");
const inputId = document.getElementById("input-id");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", async (evento) => {
  evento.preventDefault(); // Evita que la página se recargue
  const id = inputId.value;

  resultado.innerHTML = "<p>Cargando datos...</p>";

  try {
    const respuesta = await fetch(`https://typicode.com{id}`);
    
    if (!respuesta.ok) {
      throw new Error("No se encontró un usuario con ese ID.");
    }

    const usuario = await respuesta.json();
    resultado.innerHTML = `
      <h3>${usuario.name}</h3>
      <p>Email: ${usuario.email}</p>
      <p>Ciudad: ${usuario.address.city}</p>
    `;
  } catch (error) {
    resultado.innerHTML = `<p style="color: red;">❌ ${error.message}</p>`;
  }
});
//ahora en html
//<form id="form-busqueda">
//  <label for="input-id">Ingrese ID de usuario:</label>
//  <input type="number" id="input-id" required>
//  <button type="submit">Buscar</button>
//</form>
//
//<div id="resultado"></div>
//<form id="form-busqueda">
//  <input type="number" id="input-id" placeholder="ID del usuario (1-10)" required />
//  <button type="submit">Buscar</button>
//</form>
//<div id="resultado"></div>
