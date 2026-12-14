//en esta hoja estoy poniendo todos los ejercicios de repaso

// 1. reversestring
function reversestring(str) {
    return str.split("").reverse().join("");
}
console.log(reversestring("esterncleidomastoideo")); 


//2. largest number finder
function largestOfAll (arr) {
  const result =[]
  for (let i = 0; i < arr.length; i++){
    let mayor = arr[i][0];
    for (let j = 0; j < arr.length; j++){
      if (arr[i][j] > mayor){
        mayor = arr[i][j];
      }
    }
    result.push(mayor)
  }
  return result;
}
//version corta
function largestOfAll(arr) {
  return arr.map(sub => Math.max(...sub));
}


//3. first element finder
function findElement(arr, func) {
  for (let i = 0; i < arr.length; i++) {
    if (func(arr[i])) {
      return arr[i];
    }
  }
  return undefined;
}
//version corta
function findElement(arr, func) {
  return arr.find(func);
}


//4. slice and splice
function frankenSplice(arr1, arr2, index) {
  const result = arr2.slice();
  result.splice(index, 0, ...arr1);
  return result;
}


//5. pyramid
function pyramid(char, rows, inverted) {
  let result = "\n";
  for (let i = 1; i <= rows; i++) {
    const fila = inverted ? rows - i + 1 : i;
    const espacios = " ".repeat(rows - fila);
    const caracteres = char.repeat(fila * 2 - 1);
    result += espacios + caracteres + "\n";
  }
  return result;
}
//segunda version con ciclos anidados
function pyramid(char, rows, inverted) {
  let result = "\n";
  for (let i = 1; i <= rows; i++) {
    const fila = inverted ? rows - i + 1 : i;
    for (let s = 0; s < rows - fila; s++) {
      result += " ";
    }
    for (let c = 0; c < fila * 2 - 1; c++) {
      result += char;
    }
    result += "\n";
  }
  return result;
}


// 6. voleta de calificaciones
function getAverage(scores) {
  let suma = 0;
  for (let i = 0; i < scores.length; i++) {
    suma += scores[i];
  }
  return suma / scores.length;
}

function getGrade(score) {
  if (score === 100) {
    return "A+";
  } else if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

function hasPassingGrade(score) {
  return getGrade(score) !== "F";
}
function studentMsg(scores, studentScore) {
  const promedio = getAverage(scores);
  const nota = getGrade(studentScore);
  if (hasPassingGrade(studentScore)) {
    return "Class average: " + promedio + ". Your grade: " + nota + ". You passed the course.";
  } else {
    return "Class average: " + promedio + ". Your grade: " + nota + ". You failed the course.";
  }
}

//6. story fragment restoration 
function compactFragments(fragments) {
  const result = [];
  for (let i = 0; i < fragments.length; i++) {
    if (fragments[i] === undefined) {
      console.log("[COMPACTED] Removed undefined fragment at index " + i);
    } else {
      result.push(fragments[i]);
    }
  }
  return result;
}

function sortFragments(fragments) {
  const result = fragments.slice();
  for (let i = 0; i < result.length - 1; i++) {
    for (let j = 0; j < result.length - 1 - i; j++) {
      if (result[j].id > result[j + 1].id) {
        const temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;
      }
    }
  }
  return result;
}

function dedupeFragments(fragments) {
  const result = [];
  for (let i = 0; i < fragments.length; i++) {
    if (result.length === 0 || result[result.length - 1].id !== fragments[i].id) {
      result.push(fragments[i]);
    } else {
      console.log("[DEDUPED] Removed duplicate fragment with id " + fragments[i].id);
    }
  }
  return result;
}

function fillMissingFragments(fragments) {
  const result = [];
  if (fragments.length === 0) return result;
  let esperado = fragments[0].id;
  for (let i = 0; i < fragments.length; i++) {
    while (esperado < fragments[i].id) {
      result.push({ id: esperado, text: "[...]" });
      console.log("[FILLED] Added placeholder for id " + esperado);
      esperado++;
    }
    result.push(fragments[i]);
    esperado = fragments[i].id + 1;
  }
  return result;
}

function assembleStory(fragments) {
  let historia = "";
  for (let i = 0; i < fragments.length; i++) {
    historia += fragments[i].text;
    if (i < fragments.length - 1) {
      historia += "\n";
    }
  }
  return historia;
}

const compactedShuffledFragments = compactFragments(shuffledFragments);
const sortedFragments = sortFragments(compactedShuffledFragments);
const dedupedFragments = dedupeFragments(sortedFragments);
const filledFragments = fillMissingFragments(dedupedFragments);

console.log(assembleStory(filledFragments));
