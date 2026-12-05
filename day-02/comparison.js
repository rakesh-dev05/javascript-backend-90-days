// =============================================
// DAY 2 - COMPARISON OPERATORS
// Run: node comparison.js
// =============================================

// Relational operators
const a = 15;
const b = 20;

console.log("--- Relational operators ---");
console.log("a > b:", a > b);   // false: 15 is not greater than 20
console.log("a < b:", a < b);   // true: 15 is less than 20
console.log("a >= b:", a >= b); // false: 15 is not greater than or equal to 20
console.log("a <= b:", a <= b); // true: 15 is less than or equal to 20

// Equality operators: same type, different values
console.log("\n--- Example 1: Loose equality with two different numbers ---");
let firstA = 15;
let firstB = 20;

console.log("firstA == firstB:", firstA == firstB); // false
// Both operands are Numbers. No type conversion is needed.
// JavaScript compares 15 with 20; the values are different, so the result is false.

// Equality operators: different types, equivalent values after coercion
console.log("\n--- Example 2: Loose equality with a String and a Number ---");
let secondA = "20";
let secondB = 20;

console.log('secondA == secondB:', secondA == secondB); // true
// Loose equality applies its type-conversion rules.
// The string "20" is converted for comparison, so the comparison is effectively 20 == 20.

// Strict equality checks both type and value without coercing the operands
console.log("\n--- Example 3: Strict equality with a String and a Number ---");
console.log('secondA === secondB:', secondA === secondB); // false
// One operand is a String and the other is a Number, so strict equality returns false.

console.log("\n--- Example 4: Strict equality with two equal numbers ---");
console.log("20 === 20:", 20 === 20); // true
// Both operands have the same type (Number) and the same value (20).

// Inequality operators
console.log("\n--- Example 5: Loose inequality ---");
console.log(a != b); // true
// a is 15 and b is 20. Both operands are Numbers.
// Their values are different, so they are not equal and != returns true.

console.log("\n--- Example 6: Strict inequality ---");
console.log('"20" !== 20:', "20" !== 20); // true
// The values have different types, so strict inequality returns true.

// Practical backend example: age eligibility
console.log("\n--- Practical example: age eligibility ---");
const age = 20;
const minimumAge = 18;
const canRegister = age >= minimumAge;

console.log("Eligible:", canRegister); // true

// Recommendation: prefer === and !== for most application comparisons.
// Use == or != only when you intentionally want loose-equality conversion rules.
