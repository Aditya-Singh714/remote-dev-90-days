// Variables
const myName = "Aditya";
let score = 10;
score = score + 5;
console.log(myName);
console.log(score);

// Data Types
console.log(typeof myName); // string
console.log(typeof score); // number
console.log(typeof true); // boolean
console.log(typeof undefined); // undefined
console.log(typeof null); // object
console.log(typeof "5" + 2); // string
console.log(typeof "5" - 2); // number

// Conditions
const age = 24;
if (age >= 18) {
  console.log("You are an adult.");
} else {
  console.log("You are a minor.");
}

// Functions
function greet(name) {
  return `Hello, ${name}!`;
}

function add(a, b) {
  return a + b;
}

console.log(greet("Aditya"));
console.log(add(5, 10));
