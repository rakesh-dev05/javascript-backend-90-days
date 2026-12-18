// DAY 4 – WHILE LOOP | Run: node while-loop.js

console.log("Example 1 – Numbers from 1 to 5");
let i = 1;
while (i <= 5) {
    console.log(i);
    i++; // Update the counter to avoid an infinite loop.
}

console.log("\nExample 2 – Countdown");
let count = 5;
while (count >= 1) {
    console.log(count);
    count--;
}
console.log("Countdown complete.");

console.log("\nExample 3 – Initially false condition");
let number = 10;
while (number < 5) {
    console.log(number);
    number++;
}
console.log("Loop finished. The body above did not run.");
