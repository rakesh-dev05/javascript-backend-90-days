// DAY 4 – LOOPS WITH STRINGS AND ARRAYS | Run: node loop-strings-arrays.js

console.log("Example 1 – Iterate through a string");
const name = "Rakesh";
for (let i = 0; i < name.length; i++) console.log(name[i]);

console.log("\nExample 2 – Iterate through an array");
const fruits = ["Apple", "Banana", "Mango", "Orange"];
for (let i = 0; i < fruits.length; i++) console.log(fruits[i]);

console.log("\nExample 3 – Calculate the sum of array values");
const numbers = [10, 20, 30, 40, 50];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
    console.log(`After adding ${numbers[i]}, sum = ${sum}`);
}
console.log("Final sum:", sum);
