// =================================
// 1. Check if a number is even
// =================================

function isEven(num) {
  return num % 2 === 0;
}

console.log("Is Even:");
console.log(isEven(4)); // true
console.log(isEven(7)); // false
console.log(isEven(0)); // true

// =================================
// 2. Get Grade based on marks
// =================================

function getGrade(marks) {
  if (marks >= 80) {
    return "A";
  } else if (marks >= 60) {
    return "B";
  } else if (marks >= 40) {
    return "C";
  } else {
    return "Fail";
  }
}

console.log("\nGrades:");
console.log(getGrade(85)); // A
console.log(getGrade(80)); // A
console.log(getGrade(65)); // B
console.log(getGrade(40)); // C
console.log(getGrade(30)); // Fail

// =================================
// 3. Calculate total with discount
// =================================

function calculateTotal(price, quantity) {
  if (typeof price !== "number" || typeof quantity !== "number") {
    return "Invalid input";
  }

  let total = price * quantity;

  if (total > 1000) {
    total = total * 0.9; // Apply 10% discount
  }

  return total;
}

console.log("\nCalculate Total:");
console.log(calculateTotal(100, 5)); // 500
console.log(calculateTotal(200, 6)); // 1080
console.log(calculateTotal(50, 20)); // 1000 (no discount)
console.log(calculateTotal(100, "5")); // Invalid input
