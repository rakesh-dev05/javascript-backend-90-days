// =============================================
// DAY 2 - LOGICAL OPERATORS
// Run: node logical.js
// =============================================

// 1. Logical AND (&&): true only when both conditions are truthy.
console.log("--- Logical AND ---");
console.log(true && true);   // true
console.log(true && false);  // false
console.log(false && true);  // false
console.log(false && false); // false

// 2. Logical OR (||): true when at least one condition is truthy.
console.log("\n--- Logical OR ---");
console.log(true || true);   // true
console.log(true || false);  // true
console.log(false || true);  // true
console.log(false || false); // false

// 3. Logical NOT (!): converts to Boolean and reverses the truthiness.
console.log("\n--- Logical NOT ---");
console.log(!true);  // false
console.log(!false); // true

// 4. Short-circuit evaluation: && and || return operand values,
// not necessarily true or false.
console.log("\n--- Short-circuit evaluation ---");
console.log("10 && 20:", 10 && 20); // 20
console.log("10 && 0:", 10 && 0);   // 0
console.log("0 || 20:", 0 || 20);   // 20
console.log("10 || 20:", 10 || 20); // 10

// 5. Practical example: combine validation conditions.
console.log("\n--- Practical login condition ---");
const username = "rakesh";
const password = "12345";
const isAccountActive = true;

const canLogin = username !== "" && password !== "" && isAccountActive;
console.log("Can login:", canLogin); // true
