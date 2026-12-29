// Arrays
const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js"];
skills.push("TypeScript"); // Add a new skill to the end of the array
console.log(skills); // Output: ["HTML", "CSS", "JavaScript", "React", "Node.js", "TypeScript"]

// Objects
const person = {
  name: "John Doe",
  age: 30,
  profession: "Software Developer",
  skills: ["HTML", "CSS", "JavaScript"],
};
person.age = 31; // Update the age property
person.skills.push("React"); // Add a new skill to the skills array
console.log(person);

// Loops
for (let i = 0; i < skills.length; i++) {
  console.log(`Skill ${i + 1}: ${skills[i]}`);
}

// Arrays methods
const prices = [100, 150, 200, 250, 300];
const discountedPrices = prices.map((price) => price * 0.9); // Apply a 10% discount to each price
console.log(discountedPrices); // Output: [90, 135, 180, 225, 270]
const expensivePrices = prices.filter((price) => price > 200); // Filter prices greater than 200
console.log(expensivePrices); // Output: [250, 300]
