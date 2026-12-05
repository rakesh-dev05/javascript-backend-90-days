// =============================================
// DAY 2 - TYPE CONVERSION & TYPE COERCION
// Run: node type-conversion.js
// =============================================

// 1. Explicit type conversion with Number()
console.log("--- Number() ---");
console.log(Number("100"), typeof Number("100"));       // 100 number
console.log(Number("25.5"), typeof Number("25.5"));   // 25.5 number
console.log(Number(true));                              // 1
console.log(Number(false));                             // 0
console.log(Number(null));                              // 0
console.log(Number(undefined));                         // NaN
console.log(Number("hello"));                           // NaN
console.log(Number(""));                                // 0

// 2. Explicit type conversion with String()
console.log("\n--- String() ---");
console.log(String(100), typeof String(100));           // "100" string
console.log(String(true), typeof String(true));         // "true" string
console.log(String(null), typeof String(null));         // "null" string

// 3. Explicit type conversion with Boolean()
console.log("\n--- Boolean() ---");
console.log(Boolean(1));        // true
console.log(Boolean(0));        // false
console.log(Boolean("hello"));  // true
console.log(Boolean(""));       // false
console.log(Boolean([]));       // true
console.log(Boolean({}));       // true

// 4. parseInt() and parseFloat()
console.log("\n--- parseInt() and parseFloat() ---");
console.log(parseInt("25.99", 10));   // 25
console.log(parseFloat("25.99"));     // 25.99
console.log(parseInt("100px", 10));  // 100
console.log(Number("100px"));         // NaN: Number() requires the whole string to be numeric

// 5. Implicit type coercion
console.log("\n--- Type coercion ---");
console.log("10" + 5); // "105": number is converted to string for concatenation
console.log("10" - 5); // 5: string is converted to number
console.log("10" * 5); // 50
console.log("10" / 5); // 2

// 6. Evaluation order with +
console.log("\n--- Evaluation order ---");
console.log("5" + 2 + 3); // "523"
console.log(5 + 2 + "3"); // "73"
