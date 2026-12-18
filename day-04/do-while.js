// DAY 4 – DO...WHILE LOOP | Run: node do-while.js

console.log("Example 1 – Numbers from 1 to 5");
let i = 1;
do {
    console.log(i);
    i++;
} while (i <= 5);

console.log("\nExample 2 – Initially false condition");
let number = 10;
do {
    console.log(number);
    number++;
} while (number < 5);
// Prints 10 because the do block executes before the condition is checked.
