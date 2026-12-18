# Day 4 – JavaScript Backend Developer Roadmap

**Day:** 4 of 90  
**Level:** Beginner  
**Main topic:** Loops and Iteration  
**Goal:** Learn how to repeat instructions efficiently using loops, control their execution, and solve problems using iteration.

> Sequence note: Day 1 covered Variables and Data Types, Day 2 covered JavaScript Operators, and Day 3 covered Conditional Statements and Decision Making. This lesson continues the fundamentals sequence with Loops and Iteration.

## Today's learning objectives

1. Explain what loops are and why programmers use them.
2. Use the `for` loop.
3. Understand initialization, condition, and update.
4. Use the `while` loop.
5. Use the `do...while` loop.
6. Compare `for`, `while`, and `do...while`.
7. Use `break` and `continue`.
8. Work with nested loops.
9. Iterate through strings and arrays.
10. Identify and avoid infinite loops and off-by-one errors.
11. Solve coding exercises independently.

## Suggested timetable

| Time | Topic |
|---|---|
| 11:00–11:30 | Introduction to loops |
| 11:30–12:30 | `for` loop – fundamentals and execution |
| 12:30–1:30 | `while` and `do...while` |
| 1:30–2:00 | Practice and break |
| 2:00–3:00 | `break`, `continue`, and nested loops |
| 3:00–4:00 | Loops with strings and arrays |
| 4:00–5:00 | Coding exercises |
| 5:00–6:00 | Daily DSA practice |
| 6:00–7:00 | Practical assignment, Git, and revision |

---

# Part 1: What are loops?

A **loop** is a programming structure that repeats a block of code while a specified condition is satisfied.

Without a loop, printing numbers from 1 to 5 requires repeated statements:

```js
console.log(1);
console.log(2);
console.log(3);
console.log(4);
console.log(5);
```

A loop makes this shorter:

```js
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

Output:

```text
1
2
3
4
5
```

Loops are useful when you need to repeat an operation, process records, iterate through arrays and strings, calculate totals, generate tables and patterns, or process data received from a database or API.

**Backend connection:** A Node.js application may need to process many user records. Loops let you process records without writing the same code repeatedly.

---

# Part 2: The `for` loop

The `for` loop is commonly used when you know how many times you want to repeat something.

## 2.1 Syntax

```js
for (initialization; condition; update) {
    // Code to execute repeatedly
}
```

Example:

```js
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

| Part | Code | Meaning |
|---|---|---|
| Initialization | `let i = 1` | Create the loop counter and set its starting value. |
| Condition | `i <= 5` | Check whether the loop should continue. |
| Update | `i++` | Increase the counter after each iteration. |

An **iteration** means one complete execution of the loop body.

## 2.2 Initialization

```js
let i = 1;
```

This runs once before the loop starts. It creates a variable named `i` and assigns it the value `1`.

## 2.3 Condition

```js
i <= 5
```

JavaScript checks this condition before every iteration. If it is `true`, the loop body executes. If it is `false`, the loop stops.

## 2.4 Update

```js
i++;
```

This increases `i` by one after each iteration. It is equivalent to `i = i + 1`.

## 2.5 Complete execution trace

```js
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

| Iteration | Value of `i` | Condition `i <= 5` | Output |
|---:|---:|---|---:|
| 1 | 1 | `1 <= 5` → true | 1 |
| 2 | 2 | `2 <= 5` → true | 2 |
| 3 | 3 | `3 <= 5` → true | 3 |
| 4 | 4 | `4 <= 5` → true | 4 |
| 5 | 5 | `5 <= 5` → true | 5 |
| Stop | 6 | `6 <= 5` → false | Nothing |

After printing `5`, JavaScript still performs `i++`. The value becomes `6`, then the condition is checked again. Since `6 <= 5` is false, the loop stops.

Output:

```text
1
2
3
4
5
```

## 2.6 More `for` loop examples

### Example 1 – Print numbers from 1 to 10

```js
for (let i = 1; i <= 10; i++) {
    console.log(i);
}
```

Output: `1 2 3 4 5 6 7 8 9 10` (each on a separate line).

### Example 2 – Print numbers from 10 to 1

```js
for (let i = 10; i >= 1; i--) {
    console.log(i);
}
```

Output: `10 9 8 7 6 5 4 3 2 1` (each on a separate line). `i--` decreases the value by one after each iteration.

### Example 3 – Print even numbers

```js
for (let i = 2; i <= 10; i += 2) {
    console.log(i);
}
```

Output: `2 4 6 8 10`. `i += 2` is equivalent to `i = i + 2`.

### Example 4 – Print odd numbers

```js
for (let i = 1; i <= 10; i += 2) {
    console.log(i);
}
```

Output: `1 3 5 7 9`.

### Example 5 – Use a condition inside a loop

```js
for (let i = 1; i <= 5; i++) {
    if (i % 2 === 0) {
        console.log(i + " is even");
    } else {
        console.log(i + " is odd");
    }
}
```

Output:

```text
1 is odd
2 is even
3 is odd
4 is even
5 is odd
```

For `i = 2`, `2 % 2` gives `0`, and `0 === 0` is true. Therefore, the `if` block prints `2 is even`.

---

# Part 3: The `while` loop

A `while` loop repeats code as long as its condition remains truthy. It is useful when you do not know in advance exactly how many iterations are needed.

## 3.1 Syntax

```js
initialization;

while (condition) {
    // Code to repeat
    update;
}
```

## 3.2 Example 1 – Print numbers from 1 to 5

```js
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
```

Output: `1 2 3 4 5` (each on a separate line).

Execution: initialize the counter; check the condition; execute the body if true; update the counter; check again; stop when false.

## 3.3 Example 2 – Countdown

```js
let count = 5;

while (count >= 1) {
    console.log(count);
    count--;
}

console.log("Happy New Year!");
```

Output:

```text
5
4
3
2
1
Happy New Year!
```

## 3.4 Example 3 – Condition is initially false

```js
let number = 10;

while (number < 5) {
    console.log(number);
    number++;
}

console.log("Loop finished.");
```

Output:

```text
Loop finished.
```

`10 < 5` is false before the first iteration, so the loop body never executes. A `while` loop can execute zero times because it checks the condition before entering the body.

---

# Part 4: The `do...while` loop

A `do...while` loop is similar to a `while` loop, but its body executes at least once, even when its condition is initially false.

## 4.1 Syntax

```js
do {
    // Code to execute
} while (condition);
```

Notice the semicolon after the `while` condition.

## 4.2 Example 1 – Normal execution

```js
let i = 1;

do {
    console.log(i);
    i++;
} while (i <= 5);
```

Output: `1 2 3 4 5` (each on a separate line).

## 4.3 Example 2 – Condition is initially false

```js
let i = 10;

do {
    console.log(i);
    i++;
} while (i < 5);
```

Output:

```text
10
```

JavaScript enters the `do` block immediately, prints `10`, increments `i` to `11`, and checks `11 < 5`. The condition is false, so the loop ends.

## 4.4 `while` vs `do...while`

While loop:

```js
let i = 10;
while (i < 5) {
    console.log(i);
}
```

Output: nothing is printed because the condition is false at the beginning.

Do...while loop:

```js
let i = 10;
do {
    console.log(i);
} while (i < 5);
```

Output: `10`.

## 4.5 When should you use each loop?

| Loop | Best use case |
|---|---|
| `for` | When the number of iterations is known or controlled by a counter. |
| `while` | When repetition depends on a condition and the number of iterations may be unknown. |
| `do...while` | When the code must run at least once before checking the condition. |

---

# Part 5: The `break` statement

The `break` statement immediately terminates the nearest loop.

## Example 1 – Stop when the counter reaches 3

```js
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        break;
    }
    console.log(i);
}
```

Output:

```text
1
2
```

At `i = 3`, the condition is true and JavaScript executes `break`. The loop terminates; numbers 4 and 5 are not processed.

## Example 2 – Find the first matching number

```js
let numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 30) {
        console.log("Number found!");
        break;
    }
}
```

Output: `Number found!`. Once `30` is found, there is no need to check the remaining elements.

---

# Part 6: The `continue` statement

The `continue` statement skips the remaining code in the current iteration and moves to the next iteration. It does not terminate the entire loop.

## Example 1 – Skip number 3

```js
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }
    console.log(i);
}
```

Output: `1 2 4 5` (each on a separate line). At `i = 3`, `continue` skips `console.log(i)`.

## Example 2 – Print only odd numbers

```js
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue;
    }
    console.log(i);
}
```

Output: `1 3 5 7 9`.

## `break` vs `continue`

| Feature | `break` | `continue` |
|---|---|---|
| Terminates the loop | Yes | No |
| Skips current iteration | Yes, by ending the loop | Yes |
| Moves to next iteration | No | Yes |
| Common use | Stop searching after finding a result | Skip unwanted values |

---

# Part 7: Nested loops

A **nested loop** is a loop inside another loop. The inner loop executes completely for every iteration of the outer loop.

## Example 1 – Basic nested loop

```js
for (let i = 1; i <= 2; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(`i = ${i}, j = ${j}`);
    }
}
```

Output:

```text
i = 1, j = 1
i = 1, j = 2
i = 1, j = 3
i = 2, j = 1
i = 2, j = 2
i = 2, j = 3
```

The inner loop completes for `i = 1`; then the outer loop advances to `i = 2`, and the inner loop starts again at `j = 1`.

## Example 2 – Print a rectangle pattern

```js
for (let i = 1; i <= 3; i++) {
    let row = "";
    for (let j = 1; j <= 4; j++) {
        row += "* ";
    }
    console.log(row);
}
```

Output:

```text
* * * *
* * * *
* * * *
```

There are three rows, and each row contains four stars.

## Example 3 – Multiplication tables from 1 to 3

```js
for (let i = 1; i <= 3; i++) {
    console.log(`Table of ${i}`);
    for (let j = 1; j <= 5; j++) {
        console.log(`${i} x ${j} = ${i * j}`);
    }
}
```

Output:

```text
Table of 1
1 x 1 = 1
1 x 2 = 2
1 x 3 = 3
1 x 4 = 4
1 x 5 = 5
Table of 2
2 x 1 = 2
2 x 2 = 4
2 x 3 = 6
2 x 4 = 8
2 x 5 = 10
Table of 3
3 x 1 = 3
3 x 2 = 6
3 x 3 = 9
3 x 4 = 12
3 x 5 = 15
```

---

# Part 8: Iterating through strings and arrays

Loops are especially useful when working with collections of data.

## 8.1 Loop through a string

A string is made up of individual characters.

```js
let name = "Rakesh";

for (let i = 0; i < name.length; i++) {
    console.log(name[i]);
}
```

Output:

```text
R
a
k
e
s
h
```

- `name.length` gives the number of characters.
- `name[i]` accesses a character at index `i`.
- String indexing starts at `0`.

| Index | Character |
|---:|---|
| 0 | R |
| 1 | a |
| 2 | k |
| 3 | e |
| 4 | s |
| 5 | h |

## 8.2 Loop through an array

```js
let fruits = ["Apple", "Banana", "Mango", "Orange"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
```

Output:

```text
Apple
Banana
Mango
Orange
```

Array length is `4`; valid indexes are `0`, `1`, `2`, and `3`. When `i` becomes `4`, `4 < 4` is false and the loop stops.

## 8.3 Calculate the sum of array values

```js
let numbers = [10, 20, 30, 40, 50];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
}

console.log(sum);
```

Output: `150`.

Trace:

| Iteration | Current number | Calculation | New sum |
|---:|---:|---|---:|
| 1 | 10 | `0 + 10` | 10 |
| 2 | 20 | `10 + 20` | 30 |
| 3 | 30 | `30 + 30` | 60 |
| 4 | 40 | `60 + 40` | 100 |
| 5 | 50 | `100 + 50` | 150 |

This is an important pattern: using a variable to accumulate a result.

---

# Part 9: Common loop mistakes

## Mistake 1 – Infinite loop

An infinite loop happens when the loop condition never becomes false.

Incorrect:

```js
let i = 1;
while (i <= 5) {
    console.log(i);
}
```

The value of `i` never changes. It remains `1`, so `i <= 5` remains true forever.

Correct:

```js
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}
```

## Mistake 2 – Off-by-one error

```js
for (let i = 1; i < 5; i++) {
    console.log(i);
}
```

Output: `1 2 3 4`. The value `5` is missing because `i < 5` does not include `5`.

To include `5`, use `i <= 5`.

## Mistake 3 – Incorrect array condition

Incorrect:

```js
let fruits = ["Apple", "Banana", "Mango"];
for (let i = 0; i <= fruits.length; i++) {
    console.log(fruits[i]);
}
```

This tries to access `fruits[3]`, which does not exist. Use `i < fruits.length`.

## Important rules

- Always check the loop's starting value.
- Check whether the condition should use `<` or `<=`.
- Make sure the counter changes where necessary.
- Be careful with `break` and `continue`.
- With array indexing, remember that the first index is `0`.

---

# Part 10: Coding exercises

Try to solve these independently in VS Code. Do not copy solutions without understanding the logic.

## Level 1 – Beginner

### Exercise 1 – Print numbers
Write a program to print numbers from 1 to 20 using a `for` loop.

### Exercise 2 – Reverse counting
Print numbers from 20 to 1.

### Exercise 3 – Even numbers
Print all even numbers from 1 to 50.

### Exercise 4 – Odd numbers
Print all odd numbers from 1 to 50.

### Exercise 5 – Multiplication table
Take a number in a variable and print its multiplication table from 1 to 10.

Example input: `let num = 5;`.
Expected output includes `5 x 1 = 5` through `5 x 10 = 50`.

## Level 2 – Intermediate

### Exercise 6 – Sum of natural numbers
Calculate the sum of numbers from 1 to 100. Expected result: `5050`.

### Exercise 7 – Factorial
Calculate the factorial of a number. Example: `let num = 5;`. Expected output: `Factorial: 120`.

Remember: `5! = 5 × 4 × 3 × 2 × 1`.

### Exercise 8 – Count even and odd numbers
Given `let numbers = [10, 15, 20, 25, 30, 35, 40];`, count how many elements are even and how many are odd.

### Exercise 9 – Find the largest number
Given `let numbers = [10, 45, 23, 89, 12, 67];`, find the largest number using a loop. Do not use `Math.max()`.

### Exercise 10 – Reverse a string
Given `let str = "javascript";`, reverse it using a loop. Expected output: `tpircsavaj`.

## Level 3 – Advanced

### Exercise 11 – Remove spaces from a string
Given `let str = "JavaScript is a powerful language";`, remove all spaces using a loop. Expected output: `JavaScriptisapowerfullanguage`.

### Exercise 12 – Pattern printing
Print this pattern using nested loops:

```text
*
* *
* * *
* * * *
* * * * *
```

### Exercise 13 – Predict the output
Predict this program without running it. Write your predicted output in a comment before running the program.

```js
let result = 0;

for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }
    result += i;
}

console.log(result);
```

### Exercise 14 – Predict the output

```js
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 2; j++) {
        console.log(i, j);
    }
}
```

Predict every line of output and explain why the inner loop runs more than once.

---

# Part 11: Daily DSA practice

**Compulsory: solve at least two DSA problems every day.** Write your solutions separately in `dsa.js`.

## Problem 1 – Sum of digits

Given a positive integer, calculate the sum of its digits using a loop.

Example:

```text
Input: 1234
Output: 10
```

Explanation: `1 + 2 + 3 + 4 = 10`.

Hint: Try to solve this using the remainder (`%`) and division (`/`) operators.

## Problem 2 – Reverse a number

Given a positive integer, reverse its digits using a loop.

Example:

```text
Input: 12345
Output: 54321
```

Additional challenge: Try solving both problems without converting the number into a string.

---

# Part 12: Practical assignment – Number Utility Program

Build a **Number Utility Program** using loops and conditional statements.

Your program should:
1. Store a positive integer in a variable.
2. Print all numbers from `1` to that integer.
3. Calculate the sum of those numbers.
4. Count how many numbers are even and odd.
5. Print the multiplication table of that integer from 1 to 10.
6. Display the final results clearly.

Example input: `let number = 5;`.

Expected output:

```text
========== NUMBER UTILITY PROGRAM ==========

Numbers:
1 2 3 4 5

Sum: 15

Even count: 2
Odd count: 3

Multiplication Table of 5:

5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50

============================================
```

Try to use `for` loops and `if...else` statements. Do not use array methods to solve this assignment.

---

# Part 13: Recommended VS Code folder structure

```text
day-04/
├── notes.md
├── notesDay4.md
├── for-loop.js
├── while-loop.js
├── do-while.js
├── break-continue.js
├── nested-loops.js
├── loop-strings-arrays.js
├── exercises.js
├── dsa.js
├── number-utility.js
└── README.md
```

| File | What to practise |
|---|---|
| `for-loop.js` | Basic `for` loops, counting, incrementing |
| `while-loop.js` | Conditions and repetitions |
| `do-while.js` | At-least-once execution |
| `break-continue.js` | Loop control |
| `nested-loops.js` | Patterns and multiplication tables |
| `loop-strings-arrays.js` | Iterating through collections |
| `exercises.js` | All assigned coding exercises |
| `dsa.js` | Two daily DSA problems |
| `number-utility.js` | Practical assignment |

---

# Part 14: Git and GitHub practice

After completing your Day 4 work, run:

```bash
git status
git add day-04
git commit -m "Complete Day 4 JavaScript loops and iteration"
git push
```

Continue using the same GitHub repository for all 90 days.

---

# Part 15: Day 4 completion checklist

- [ ] I understand what a loop is and why it is needed.
- [ ] I understand how a `for` loop executes.
- [ ] I understand initialization, condition, and update.
- [ ] I can use a `while` loop.
- [ ] I can use a `do...while` loop.
- [ ] I understand the difference between all three loop types.
- [ ] I understand `break` and `continue`.
- [ ] I understand nested loops.
- [ ] I can iterate through strings and arrays.
- [ ] I can calculate a sum using a loop.
- [ ] I know how to avoid infinite loops.
- [ ] I know how to avoid off-by-one errors.
- [ ] I completed the coding exercises.
- [ ] I solved both DSA problems.
- [ ] I completed the Number Utility Program.
- [ ] I committed my Day 4 work to GitHub.

**Remember: Don't just read JavaScript. Write JavaScript every day.**
