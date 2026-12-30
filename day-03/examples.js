// Arrow function
const square = (num) => num * num;
console.log(square(5)); // Output: 25

// Template literals
const user = { name: "Aditya", role: "Developer" };
console.log(`Hello, my name is ${user.name} and I am a ${user.role}.`); // Output: Hello, my name is Aditya and I am a Developer.

// Destructuring assignment
const { name, role } = user;
console.log(name); // Output: Aditya
console.log(role); // Output: Developer

// Spread operator
const updatedUser = { ...user, role: "Senior Developer" };
console.log(updatedUser); // Output: { name: 'Aditya', role: 'Senior Developer' }
console.log(user); // Output: { name: 'Aditya', role: 'Developer' }
