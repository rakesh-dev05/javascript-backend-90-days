// DAY 4 – BREAK AND CONTINUE | Run: node break-continue.js

console.log("Example 1 – break when i reaches 3");
for (let i = 1; i <= 5; i++) {
    if (i === 3) break;
    console.log(i);
} // Output: 1, 2

console.log("\nExample 2 – continue when i reaches 3");
for (let i = 1; i <= 5; i++) {
    if (i === 3) continue;
    console.log(i);
} // Output: 1, 2, 4, 5

console.log("\nExample 3 – Print only odd numbers");
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;
    console.log(i);
} // Output: 1, 3, 5, 7, 9

console.log("\nExample 4 – Search and stop at first match");
const numbers = [10, 20, 30, 40, 50];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 30) {
        console.log("Number found!");
        break;
    }
}
