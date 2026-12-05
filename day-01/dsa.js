// Problem 1 – Even or Odd
// Given a positive integer n, determine whether it is even.

// Return true if it is even; otherwise, return false.

// Examples:
// Input: n = 15
// Output: false

// Input: n = 44
// Output: true

// Hint: Use the remainder operator %.

// let n = 15;
// n = n % 2 ? false : true;
// console.log(n);


let n = 15;
let isEven = n % 2 === 0;
console.log(n);

// Problem 2 – Positive, Negative or Zero
// Given a number n, determine whether it is positive, negative or zero.

// Examples:
// Input: n = 10
// Output: "Positive"

// Input: n = -5
// Output: "Negative"

// Input: n = 0
// Output: "Zero"

// Hint: Use if, else if and else.

let num = 1;
if (num > 0) {
    console.log('Positive');
} else if (num < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}