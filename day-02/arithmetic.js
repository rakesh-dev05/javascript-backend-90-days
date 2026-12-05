// =============================================
// DAY 2 - ARITHMETIC, INCREMENT & ASSIGNMENT
// Run: node arithmetic.js
// =============================================

// 1. Arithmetic operators
const num1 = 10;
const num2 = 20;

console.log("--- Arithmetic operators ---");
console.log("Addition:", num1 + num2);             // 30
console.log("Subtraction:", num1 - num2);          // -10
console.log("Multiplication:", num1 * num2);       // 200
console.log("Division:", num1 / num2);             // 0.5
console.log("Modulus:", num1 % num2);              // 10 (remainder)
console.log("Exponentiation:", num1 ** 2);         // 100

// 2. Modulus example: even or odd
const checkNumber = 14;
console.log("\n--- Even or odd ---");
console.log(checkNumber % 2 === 0 ? "Even" : "Odd");

// 3. Post-increment: use the current value, then increment
console.log("\n--- Post-increment ---");
let postValue = 5;
const postResult = postValue++;
console.log("Result:", postResult); // 5
console.log("Updated variable:", postValue); // 6

// 4. Pre-increment: increment first, then use the new value
console.log("\n--- Pre-increment ---");
let preValue = 5;
const preResult = ++preValue;
console.log("Result:", preResult); // 6
console.log("Updated variable:", preValue); // 6

// 5. Decrement
console.log("\n--- Decrement ---");
let decrementValue = 5;
console.log("Post-decrement result:", decrementValue--); // 5
console.log("Value after decrement:", decrementValue); // 4
console.log("Pre-decrement result:", --decrementValue); // 3

// 6. Compound assignment operators
console.log("\n--- Assignment operators ---");
let score = 10;

score += 5;  // same as score = score + 5
console.log("After += 5:", score); // 15

score -= 3;  // same as score = score - 3
console.log("After -= 3:", score); // 12

score *= 2;  // same as score = score * 2
console.log("After *= 2:", score); // 24

score /= 4;  // same as score = score / 4
console.log("After /= 4:", score); // 6

score %= 4;  // same as score = score % 4
console.log("After %= 4:", score); // 2

let power = 2;
power **= 3; // same as power = power ** 3
console.log("After **= 3:", power); // 8
