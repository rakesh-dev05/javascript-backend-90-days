// DAY 4 – FOR LOOP | Run: node for-loop.js

console.log("Example 1 – Numbers from 1 to 5");
for (let i = 1; i <= 5; i++) console.log(i);

console.log("\nExample 2 – Countdown from 10 to 1");
for (let i = 10; i >= 1; i--) console.log(i);

console.log("\nExample 3 – Even numbers from 2 to 10");
for (let i = 2; i <= 10; i += 2) console.log(i);

console.log("\nExample 4 – Odd numbers from 1 to 9");
for (let i = 1; i <= 10; i += 2) console.log(i);

console.log("\nExample 5 – Combine a loop with if...else");
for (let i = 1; i <= 5; i++) {
    if (i % 2 === 0) console.log(`${i} is even`);
    else console.log(`${i} is odd`);
}
