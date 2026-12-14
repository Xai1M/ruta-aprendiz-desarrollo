//7. title case converter
function titleCase(str) {
  const palabras = str.toLowerCase().split(" ");
  const resultado = [];
  for (let i = 0; i < palabras.length; i++) {
    const palabra = palabras[i];
    resultado.push(palabra[0].toUpperCase() + palabra.slice(1));
  }
  return resultado.join(" ");
}
//versión con map
function titleCase(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map(palabra => palabra[0].toUpperCase() + palabra.slice(1))
    .join(" ");
}


//8. eliminador de valores falsos
function bouncer(arr) {
  const resultado = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i]) {
      resultado.push(arr[i]);
    }
  }
  return resultado;
}


//9.  Programa de Gestión de Inventario
const inventory = [];

function findProductIndex(name) {
  const buscado = name.toLowerCase();
  for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].name === buscado) {
      return i;
    }
  }
  return -1;
}

function addProduct(product) {
  const nombre = product.name.toLowerCase();
  const indice = findProductIndex(nombre);
  if (indice !== -1) {
    inventory[indice].quantity += product.quantity;
    console.log(nombre + " quantity updated");
  } else {
    inventory.push({ name: nombre, quantity: product.quantity });
    console.log(nombre + " added to inventory");
  }
}

function removeProduct(name, quantity) {
  const nombre = name.toLowerCase();
  const index = findProductIndex(nombre);

  if (index === -1) {
    console.log(nombre + " not found");
    return;
  }

  const item = inventory[index];

  if (quantity > item.quantity) {
    console.log("Not enough " + nombre + " available, remaining pieces: " + item.quantity);
    return;
  }

  item.quantity -= quantity;

  if (item.quantity === 0) {
    inventory.splice(index, 1);
    console.log(nombre + " removed from inventory");
  } else {
    console.log("Remaining " + nombre + " pieces: " + item.quantity);
  }
}


//10. Unión Única Ordenada
function uniteUnique (...arrs){
  const resultado = [];
  for (let i = 0; i < arrs.length; i++){
    for(let j = 0; j < arrs[i].length; j++){
      const valor = arrs[i][j];
      if (!resultado.includes(valor)){
        resultado.push(valor);
      }
    }
  }
  return resultado
}


//11. generador de contraseñas aleatorias
function generatePassword(length) {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+[]{}|;:,.<>?";
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }
  return password;
}   
const passwordLength = 12;
const randomPassword = generatePassword(passwordLength);
console.log("Generated password:", randomPassword);


//12. algoritmo para sumar todos los numeros
function sumAll(arr){
  const min = Math.min(arr[0], arr[1]);
  const max = Math.max(arr[0], arr[1]);

  let suma = 0;
  for (let i = min; i <= max; i++) {
    suma += i;
  }

  return suma;
}

//13. generador de pares de ADN
function pairElement(str) {
  const pairs = {
    A: "T",
    T: "A",
    C: "G",
    G: "C"
  };
  
  const result = [];
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (pairs[char]) {
            result.push([char, pairs[char]]);
        }
    }
    
    return result;
    }
//versión con map
function pairElement(str) {
  const pairs = {
    A: "T",
    T: "A",
    C: "G",
    G: "C"
  };
  
  return str.split("").map(char => [char, pairs[char]]);
}



//14. convertidor de entidades HTML
function convertHTML(str) {
  const entities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;"
  };

  return str.replace(/[&<>"']/g, match => entities[match]);
}



//15. odd fibonacci sum calculator
function sumFibs(num) {
  let a = 1, b = 1, sum = 0;
  
  while (a <= num) {
    if (a % 2 !== 0) {
      sum += a;
    }
    [a, b] = [b, a + b];
  }
  
  return sum;
}



//16. element skipper
function dropElements(arr, func) {
  let index = 0;
  while (index < arr.length && !func(arr[index])) {
    index++;
  }
  return arr.slice(index);
}   



//mezclador de listas de reproduccion
//(lista de reproduccion imaginaria)
function flattenPlaylists(playlists) {
  if (!Array.isArray(playlists)) {
    return [];
  }

  const flat = [];

  for (let i = 0; i < playlists.length; i++) {
    const lista = playlists[i];
    for (let j = 0; j < lista.length; j++) {
      const track = lista[j];
      flat.push({ ...track, source: [i, j] });
    }
  }

  return flat;
}

function scoreTracks(tracks) {
  return tracks.map((track) => ({
    ...track,
    score: track.votes * 10 - Math.abs(track.bpm - 120)
  }));
}

function dedupeTracks(tracks) {
  const vistos = [];
  const resultado = [];

  for (const track of tracks) {
    if (!vistos.includes(track.trackId)) {
      vistos.push(track.trackId);
      resultado.push(track);
    }
  }

  return resultado;
}

function enforceArtistQuota(tracks, maxPerArtist) {
  const conteo = {};
  const resultado = [];

  for (const track of tracks) {
    const actual = conteo[track.artist] || 0;
    if (actual < maxPerArtist) {
      conteo[track.artist] = actual + 1;
      resultado.push(track);
    }
  }

  return resultado;
}

function buildSchedule(tracks) {
  return tracks.map((track, index) => ({
    slot: index + 1,
    trackId: track.trackId
  }));
}

function remixPlaylist(playlists, maxPerArtist) {
  const flat = flattenPlaylists(playlists);
  const scored = scoreTracks(flat);
  const deduped = dedupeTracks(scored);
  const limited = enforceArtistQuota(deduped, maxPerArtist);
  return buildSchedule(limited);
}
