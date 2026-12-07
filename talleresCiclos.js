//en esta hoja estarán todos mis talleres y laboratorios de ciclos en javascript

// taller 1. word counter
function printCharacters(str) {
  for (const char of str) {
    console.log(char);
  }
}
printCharacters("hello");

function getMatchedWordCount(sentence, match) {
  let count = 0;
  
  for (const word of sentence) {
    if (word === match) {
      count++;
    }
    console.log(`Checking "${word}" against "${match}" | Running count: ${count}`);
  }
  
  return count;
}

console.log(
  getMatchedWordCount(
    ["I", "really", "really", "really", "like", "to", "code"],
    "really"
  )
);

console.log (getMatchedWordCount(["Do", "not", "fear", "the", "dandy", "lion"], "dandy"))

// lab 1: factorial calculator

let num = 7;

function factorialCalculator(number) {
  let result = 1;
  for (let i = 1; i <= number; i++) {
    result *= i;
  }
  return result;
}

let factorial = factorialCalculator(num);
let resultMsg = `Factorial of ${num} is ${factorial}`;
console.log(resultMsg);

// lab 2: repeat string
function repeatStringNumTimes(str, num){
if (num <= 0){
return ""}
let result = "";
for (let i = 0; i < num; i++){
  result += str; 
}
return result
}

console.log (repeatStringNumTimes("abc", 3));
console.log (repeatStringNumTimes("abc", 0));

//lab 3: fibonacci sequence
function fibonacciSequence(n) {
  let sequence = [];
  let a = 0, b = 1;
  
  for (let i = 0; i < n; i++) {
    sequence.push(a);
    [a, b] = [b, a + b];
  }
  
  return sequence;
}
console.log("this is the fibonacci sequence of 10 numbers");
console.log(fibonacciSequence(10));

//taller 2. sentence analyzer
function getVowelCount(sentence) {
  const vowels = "aeiou";
  let count = 0;

  for (const char of sentence.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
console.log("this is the vowel count of the sentence 'Apples are tasty fruits'");
const vowelCount = getVowelCount("Apples are tasty fruits");
console.log(`Vowel Count: ${vowelCount}`);

function getConsonantCount(sentence) {
  const consonants = "bcdfghjklmnpqrstvwxyz";
  let count = 0;

  for (const char of sentence.toLowerCase()) {
    if (consonants.includes(char)) {
      count++;
    }
  }
  return count;
}

console.log("this is the consonant count of the sentence 'Coding is fun'");
const consonantCount = getConsonantCount("Coding is fun");
console.log(`Consonant Count: ${consonantCount}`);

function getPunctuationCount(sentence) {
  const punctuations = ".,!?;:-()[]{}\"'–";
  let count = 0;

  for (const char of sentence) {
    if (punctuations.includes(char)) {
      count++;
    }
  }
  return count;
}
console.log("this is the punctuation count of the sentence 'WHAT?!?!?!?!?'");
const punctuationCount = getPunctuationCount("WHAT?!?!?!?!?");
console.log(`Punctuation Count: ${punctuationCount}`);

function getWordCount(sentence) {
  if (sentence.trim() === "") {
    return 0;
  }
  
  const words = sentence.trim().split(" ");
  let count = 0;

  for (const word of words) {
    if (word !== "") {
      count++;
    }
  }

  return count;
}

console.log("this is the word count of the sentence 'I love freeCodeCamp'");
const wordCount = getWordCount("I love freeCodeCamp");
console.log(`Word Count: ${wordCount}`);

//lab 4 : longest word in a string
function findLongestWordLength(sentence) {
  const words = sentence.split(" ");
  let longestLength = 0;

  for (const word of words) {
    if (word.length > longestLength) {
      longestLength = word.length;
    }
  }

  return longestLength;
}
console.log("this is the length of the longest word in the sentence 'The quick brown fox jumps over the lazy dog'");
const longestWordLength = findLongestWordLength("The quick brown fox jumps over the lazy dog");
console.log(`Longest Word Length: ${longestWordLength}`);

//lab 5: implement the mutation
function mutation(arr) {
  const first = arr[0].toLowerCase();
  return [...arr[1].toLowerCase()].every(letter => first.includes(letter));
}
console.log("this is the result of the mutation function");
console.log(mutation(["hello", "hey"]));

//lab 6: missing letter detector
function fearNotLetter (str){
  for (let  i = 1; i < str.length; i++){
    const current = str.charCodeAt(i);
    const previous = str.charCodeAt(i -1) 
    if (current - previous > 1) {
      return String.fromCharCode(previous + 1);
    }
  }
    return undefined;
}
console.log("this is the result of the missing letter detector function");
console.log(fearNotLetter("abce"));

//lab 7: sum all numbers in a range
function sumAll(arr) {
  const [min, max] = arr.sort((a, b) => a - b);
  let sum = 0;

  for (let i = min; i <= max; i++) {
    sum += i;
  }

  return sum;
}
console.log("this is the result of the sum all numbers in a range function");
console.log(sumAll([7, 77]));

//lab 8 perfil finder
let contacts = [
  {
    firstName: "Akira",
    lastName: "Laine",
    number: "0543236543",
    likes: ["Pizza", "Coding", "Brownie Points"],
  },
  {
    firstName: "Harry",
    lastName: "Potter",
    number: "0994372684",
    likes: ["Hogwarts", "Magic", "Hagrid"],
  },
  {
    firstName: "Sherlock",
    lastName: "Holmes",
    number: "0487345643",
    likes: ["Intriguing Cases", "Violin"],
  },
  {
    firstName: "Kristian",
    lastName: "Vos",
    number: "unknown",
    likes: ["JavaScript", "Gaming", "Foxes"],
  },
];
function lookUpProfile(name, prop) {
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].firstName === name) {
      if (contacts[i].hasOwnProperty(prop)) {
        return contacts[i][prop];
      } else {
        return "No such property";
      }
    }
  }
  return "No such contact";
}

console.log("this is the result of the perfil finder function");
console.log(lookUpProfile("Akira", "likes"));
console.log(lookUpProfile("Kristian", "lastName"));
console.log(lookUpProfile("Sherlock", "address"));
console.log(lookUpProfile("Harry", "number"));

//lab 9: data sanitizer
function sanitizeLog(entry, disallowedCharacters) {
  let result = "";
  for (let i = 0; i < entry.length; i++) {
    if (disallowedCharacters.includes(entry[i])) {
      result += "#";
    } else {
      result += entry[i];
    }
  }
  return result;
}

function cleanLogs(logs, disallowedCharacters) {
  let totalCount = 0;
  let sanitizedCount = 0;
  let informationalCount = 0;
  const cleaned = [];

  for (let i = 0; i < logs.length; i++) {
    const entry = logs[i];
    totalCount++;

    if (entry.includes("$")) {
      return "Sanitizing stopped. Failure Reason: Fatal character occurred.";
    }

    if (entry[0] === "/") {
      informationalCount++;
      cleaned.push(entry);
    } else {
      sanitizedCount++;
      cleaned.push(sanitizeLog(entry, disallowedCharacters));
    }
  }

  return (
    "Total Entry Count: " + totalCount + ". " +
    "Sanitized Entry Count: " + sanitizedCount + ". " +
    "Informational Entry Count: " + informationalCount + ". " +
    "Finished sanitizing logs."
  );
}

console.log("this is the result of the data sanitizer function");
console.log(cleanLogs(["/info", "user$data", "normal entry"], ["$", "%"]));


