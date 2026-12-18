// DAY 4 – NESTED LOOPS | Run: node nested-loops.js

console.log("Example 1 – Basic nested loop");
for (let i = 1; i <= 2; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(`i = ${i}, j = ${j}`);
    }
}

console.log("\nExample 2 – Rectangle pattern");
for (let i = 1; i <= 3; i++) {
    let row = "";
    for (let j = 1; j <= 4; j++) row += "* ";
    console.log(row);
}

console.log("\nExample 3 – Multiplication tables from 1 to 3");
for (let i = 1; i <= 3; i++) {
    console.log(`Table of ${i}`);
    for (let j = 1; j <= 5; j++) {
        console.log(`${i} x ${j} = ${i * j}`);
    }
}
