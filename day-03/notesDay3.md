# Day 3 – JavaScript Backend Developer Roadmap

**Day:** 3 of 90  
**Level:** Beginner  
**Main topic:** Conditional Statements and Decision Making  
**Goal:** Learn how JavaScript chooses which code to execute based on conditions.

> Day 1 covered Variables and Data Types. Day 2 covered JavaScript Operators. This lesson continues the fundamentals sequence with conditional statements.

---

## Today's learning objectives

By the end of Day 3, you should be able to:

1. Explain conditional statements and decision-making.
2. Use `if`.
3. Use `if...else`.
4. Use `if...else if...else`.
5. Understand nested `if` statements.
6. Combine conditions with logical operators.
7. Use `switch`.
8. Use the ternary operator (`? :`).
9. Choose between `if...else`, `switch`, and ternary.
10. Solve coding problems using conditional logic.

## Suggested timetable

| Time | Topic |
|---|---|
| 11:00–11:30 | Introduction to decision-making |
| 11:30–12:30 | `if` and `if...else` |
| 12:30–1:30 | `else if` and nested `if` |
| 1:30–2:00 | Practice and break |
| 2:00–3:00 | Logical conditions and practical examples |
| 3:00–4:00 | `switch` statement |
| 4:00–4:45 | Ternary operator |
| 4:45–5:30 | Coding exercises |
| 5:30–6:15 | DSA practice |
| 6:15–7:00 | Practical assignment, Git, and revision |

---

# Part 1: What are conditional statements?

A conditional statement lets a program choose which code to execute based on whether a condition is truthy or falsy.

```js
let age = 20;

if (age >= 18) {
    console.log("You are eligible to register.");
} else {
    console.log("You are not eligible to register.");
}
```

Output:

```text
You are eligible to register.
```

Step by step:

1. `age` contains `20`.
2. JavaScript evaluates `age >= 18`.
3. The comparison is `20 >= 18`.
4. The result is `true`.
5. JavaScript executes the `if` block and skips the `else` block.

A useful mental model:

- If the condition is truthy, execute the `if` block.
- Otherwise, execute the `else` block when one exists.

Conditions use the truthiness rules introduced on Day 2.

---

# Part 2: The `if` statement

The `if` statement executes its block only when the condition is truthy.

## Syntax

```js
if (condition) {
    // Runs when the condition is truthy
}
```

## Example 1 – Condition is true

```js
let age = 20;

if (age >= 18) {
    console.log("You are eligible.");
}
```

Output:

```text
You are eligible.
```

Step by step:

1. `age` is `20`.
2. JavaScript checks `20 >= 18`.
3. The condition is `true`.
4. The statement inside the block executes.

## Example 2 – Condition is false

```js
let age = 15;

if (age >= 18) {
    console.log("You are eligible.");
}

console.log("Program completed.");
```

Output:

```text
Program completed.
```

Step by step:

1. `age` is `15`.
2. JavaScript checks `15 >= 18`.
3. The condition is `false`.
4. The `if` block is skipped.
5. Execution continues after the block.

An `if` statement does not require an `else` block.

## Example 3 – Checking a positive number

```js
let num = 10;

if (num > 0) {
    console.log("Positive number");
}
```

Output:

```text
Positive number
```

`10 > 0` is `true`, so the message is printed.

## Example 4 – Checking a negative number

```js
let num = -5;

if (num < 0) {
    console.log("Negative number");
}
```

Output:

```text
Negative number
```

`-5 < 0` is `true`, so the message is printed.

## Example 5 – Boolean condition

```js
let isLoggedIn = true;

if (isLoggedIn) {
    console.log("Welcome back!");
}
```

Output:

```text
Welcome back!
```

When a variable already contains a Boolean, `if (isLoggedIn)` is usually clearer than `if (isLoggedIn === true)`.

---

# Part 3: The `if...else` statement

Use `if...else` when there are two possible paths.

## Syntax

```js
if (condition) {
    // Runs when the condition is truthy
} else {
    // Runs when the condition is falsy
}
```

## Example 1 – Age eligibility

```js
let age = 16;

if (age >= 18) {
    console.log("You are eligible to register.");
} else {
    console.log("You are not eligible to register.");
}
```

Output:

```text
You are not eligible to register.
```

Step by step:

1. `age` is `16`.
2. JavaScript checks `16 >= 18`.
3. The result is `false`.
4. The `if` block is skipped.
5. The `else` block executes.

## Example 2 – Even or odd

```js
let num = 7;

if (num % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}
```

Output:

```text
Odd
```

Step by step:

1. `num` is `7`.
2. `7 % 2` returns the remainder `1`.
3. JavaScript checks `1 === 0`.
4. The result is `false`.
5. The `else` block prints `Odd`.

Change `num` to `8`:

```js
let num = 8;

if (num % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}
```

Output:

```text
Even
```

Here, `8 % 2` is `0`, so `0 === 0` is true.

## Example 3 – Positive or negative (and a limitation)

```js
let num = -10;

if (num >= 0) {
    console.log("Positive");
} else {
    console.log("Negative");
}
```

Output:

```text
Negative
```

Notice that this code labels zero as `"Positive"` because `0 >= 0` is true. We need an additional branch to classify zero separately. That is the purpose of `else if`.

---

# Part 4: The `if...else if...else` statement

Use `else if` when there are more than two possible outcomes.

## Syntax

```js
if (condition1) {
    // First condition is truthy
} else if (condition2) {
    // First was falsy and second is truthy
} else {
    // All earlier conditions were falsy
}
```

JavaScript checks conditions from top to bottom. It executes the first matching block and skips the remaining branches.

## Example 1 – Positive, negative, or zero

```js
let num = -5;

if (num > 0) {
    console.log("Positive");
} else if (num < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}
```

Output:

```text
Negative
```

Step by step:

1. Check `num > 0`: `-5 > 0` is false.
2. Check `num < 0`: `-5 < 0` is true.
3. Execute the second block and print `Negative`.
4. Skip the final `else`.

| `num` | First condition | Second condition | Output |
|---:|---|---|---|
| `10` | true | Not checked | Positive |
| `-5` | false | true | Negative |
| `0` | false | false | Zero |

## Example 2 – Student grading system

| Marks | Grade |
|---:|---|
| 90–100 | A |
| 80–89 | B |
| 70–79 | C |
| 60–69 | D |
| Below 60 | F |

```js
let marks = 85;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 80) {
    console.log("Grade B");
} else if (marks >= 70) {
    console.log("Grade C");
} else if (marks >= 60) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}
```

Output:

```text
Grade B
```

Step by step:

1. `marks >= 90` → `85 >= 90` → false.
2. `marks >= 80` → `85 >= 80` → true.
3. Print `Grade B`.
4. Skip every remaining branch.

### Why condition order matters

This order is incorrect for the grading rules:

```js
let marks = 95;

if (marks >= 60) {
    console.log("Grade D");
} else if (marks >= 90) {
    console.log("Grade A");
}
```

Output:

```text
Grade D
```

The first condition is already true, so JavaScript never checks the second condition. When using descending grade thresholds, check the highest threshold first.

**Important:** This grading example assumes marks are already in the 0–100 range. The practical assignment later adds input validation.

---

# Part 5: Nested `if` statements

A nested `if` means placing one `if` statement inside another `if` or `else` block.

Use it when a second decision should be checked only after the first decision succeeds.

## Example 1 – Login-style decision

This is a learning example of conditional logic, not a complete authentication system.

```js
let username = "rakesh";
let password = "12345";
let isAccountActive = true;

if (username !== "") {
    if (password !== "") {
        if (isAccountActive) {
            console.log("All checks passed.");
        } else {
            console.log("Account is inactive.");
        }
    } else {
        console.log("Password is missing.");
    }
} else {
    console.log("Username is missing.");
}
```

Output:

```text
All checks passed.
```

Step by step:

1. Check whether `username !== ""`. It is true.
2. Enter the outer `if` block.
3. Check whether `password !== ""`. It is true.
4. Enter the next nested block.
5. Check `isAccountActive`. It is true.
6. Print `All checks passed.`

## Example 2 – Password is missing

```js
let username = "rakesh";
let password = "";
let isAccountActive = true;

if (username !== "") {
    if (password !== "") {
        if (isAccountActive) {
            console.log("All checks passed.");
        } else {
            console.log("Account is inactive.");
        }
    } else {
        console.log("Password is missing.");
    }
} else {
    console.log("Username is missing.");
}
```

Output:

```text
Password is missing.
```

The first condition passes, but the second condition fails. JavaScript runs the `else` associated with the second `if`.

---

# Part 6: Combining conditions with logical operators

Day 2 introduced `&&`, `||`, and `!`. Today, use them inside conditions.

## 6.1 Logical AND (`&&`): all conditions must be truthy

Example: A person must be at least 18 and have an identity card.

```js
let age = 22;
let hasIdentityCard = true;

if (age >= 18 && hasIdentityCard) {
    console.log("Entry allowed.");
} else {
    console.log("Entry denied.");
}
```

Output:

```text
Entry allowed.
```

Step by step:

1. `age >= 18` → `22 >= 18` → true.
2. `hasIdentityCard` → true.
3. `true && true` → true.
4. The `if` block executes.

Change the second value:

```js
let age = 22;
let hasIdentityCard = false;

if (age >= 18 && hasIdentityCard) {
    console.log("Entry allowed.");
} else {
    console.log("Entry denied.");
}
```

Output:

```text
Entry denied.
```

The age condition is true, but the identity-card condition is false. AND requires both to be truthy.

## 6.2 Logical OR (`||`): at least one condition must be truthy

Example: A customer receives a special offer if they are a member or have a valid coupon.

```js
let isMember = false;
let hasCoupon = true;

if (isMember || hasCoupon) {
    console.log("Offer applied.");
} else {
    console.log("No offer available.");
}
```

Output:

```text
Offer applied.
```

Step by step:

1. `isMember` is false.
2. `hasCoupon` is true.
3. `false || true` is true.
4. The `if` block executes.

## 6.3 Logical NOT (`!`): reverse truthiness

```js
let isBlocked = false;

if (!isBlocked) {
    console.log("Account can continue.");
} else {
    console.log("Account is blocked.");
}
```

Output:

```text
Account can continue.
```

Step by step:

1. `isBlocked` is false.
2. `!isBlocked` reverses it to true.
3. The `if` block executes.

## 6.4 Combining three conditions

```js
let age = 25;
let isVerified = true;
let isBlocked = false;

if (age >= 18 && isVerified && !isBlocked) {
    console.log("User can continue.");
} else {
    console.log("User cannot continue.");
}
```

Output:

```text
User can continue.
```

This combines the ideas from Day 2 with today's conditional statements.

---

# Part 7: The `switch` statement

A `switch` statement is useful when one expression is compared with several specific possible values.

## Syntax

```js
switch (expression) {
    case value1:
        // Runs when expression matches value1
        break;

    case value2:
        // Runs when expression matches value2
        break;

    default:
        // Runs when no case matches
}
```

Important parts:

- `switch` evaluates the expression.
- `case` provides a value to compare against.
- `break` exits the switch after a matching case.
- `default` runs when no case matches. It is optional but commonly useful.

## Example 1 – Day of the week

```js
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    default:
        console.log("Invalid day");
}
```

Output:

```text
Wednesday
```

Step by step:

1. `day` contains the Number value `3`.
2. JavaScript evaluates the switch expression: `3`.
3. It checks the cases until it finds `case 3`.
4. It executes `console.log("Wednesday")`.
5. `break` exits the switch.
6. The remaining cases are not executed.

## Example 2 – The `default` case

```js
let day = 8;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    default:
        console.log("Invalid day");
}
```

Output:

```text
Invalid day
```

No case matches `8`, so `default` executes.

## Example 3 – `switch` uses strict matching

```js
let value = "2";

switch (value) {
    case 2:
        console.log("Number two");
        break;
    case "2":
        console.log("String two");
        break;
    default:
        console.log("No match");
}
```

Output:

```text
String two
```

Why?

1. `value` is a String containing `"2"`.
2. `case 2` contains a Number, so it does not match.
3. `case "2"` contains a String with the same value and type.
4. That case executes.

`switch` case matching uses strict equality (`===`). It does not automatically convert `"2"` into `2`.

## Example 4 – What happens without `break`?

```js
let day = 2;

switch (day) {
    case 1:
        console.log("Monday");
    case 2:
        console.log("Tuesday");
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}
```

Output:

```text
Tuesday
Wednesday
```

Why?

1. `case 2` matches.
2. JavaScript prints `Tuesday`.
3. There is no `break`, so execution continues into the next case.
4. JavaScript prints `Wednesday`.
5. It reaches `break` and exits.

This behaviour is called **fall-through**.

Use `break` when you want to stop after a matching case. Fall-through can be intentional, but accidental fall-through is a common bug.

---

# Part 8: The Ternary Operator (`? :`)

The ternary operator is a shorter way to write a simple `if...else` expression.

It is called the ternary operator because it uses three parts:

1. A condition
2. A value or expression for the truthy case
3. A value or expression for the falsy case

## Syntax

```js
condition ? valueIfTrue : valueIfFalse;
```

## Example 1 – Age eligibility

Using `if...else`:

```js
let age = 20;
let message;

if (age >= 18) {
    message = "Eligible";
} else {
    message = "Not eligible";
}

console.log(message);
```

Output:

```text
Eligible
```

Now write the same decision with a ternary operator:

```js
let age = 20;

let message = age >= 18 ? "Eligible" : "Not eligible";

console.log(message);
```

Output:

```text
Eligible
```

Step by step:

1. JavaScript checks `age >= 18`.
2. `20 >= 18` is true.
3. It selects the expression after `?`.
4. `message` receives `"Eligible"`.
5. The expression after `:` is not selected.

## Example 2 – Condition is false

```js
let age = 16;

let message = age >= 18 ? "Eligible" : "Not eligible";

console.log(message);
```

Output:

```text
Not eligible
```

The condition is false, so JavaScript selects the expression after `:`.

## Example 3 – Even or odd

```js
let num = 7;

let result = num % 2 === 0 ? "Even" : "Odd";

console.log(result);
```

Output:

```text
Odd
```

Step by step:

1. Calculate `7 % 2` → `1`.
2. Check `1 === 0` → false.
3. Select `"Odd"`.
4. Store it in `result`.
5. Print `Odd`.

## Example 4 – Ternary directly in `console.log`

```js
let isLoggedIn = true;

console.log(isLoggedIn ? "Welcome" : "Please log in");
```

Output:

```text
Welcome
```

The ternary expression itself produces a value, which is passed directly to `console.log()`.

**Best practice:** Use ternary for short, simple decisions. Use `if...else` when the logic has multiple statements or becomes difficult to read. Avoid deeply nested ternary expressions.

---

# Part 9: `if...else` vs. `switch` vs. ternary

| Feature | `if...else` | `switch` | Ternary |
|---|---|---|---|
| Best for | Ranges and complex conditions | Many exact-value choices | One simple two-way choice |
| Conditions | Any Boolean expression | Compares one expression with cases | One condition |
| Multiple branches | Yes, with `else if` | Yes, with `case` | Nested ternary is possible but often hard to read |
| Output | Executes statements | Executes matching case | Produces a value |

Examples:

**Use `if...else` for ranges:**

```js
if (marks >= 90) {
    console.log("A");
} else if (marks >= 80) {
    console.log("B");
}
```

**Use `switch` for exact choices:**

```js
switch (role) {
    case "admin":
        console.log("Admin dashboard");
        break;
    case "user":
        console.log("User dashboard");
        break;
    default:
        console.log("Unknown role");
}
```

**Use ternary for a short two-way result:**

```js
let result = age >= 18 ? "Adult" : "Minor";
```

---

# Part 10: Common mistakes to avoid

## Mistake 1 – Using assignment (`=`) instead of comparison (`===`)

Incorrect:

```js
let age = 18;

if (age = 20) {
    console.log("Condition passed");
}
```

This assigns `20` to `age`. The expression evaluates to `20`, which is truthy, so the block runs. It does not compare age with 20.

Correct:

```js
let age = 18;

if (age === 20) {
    console.log("Condition passed");
} else {
    console.log("Condition failed");
}
```

Output:

```text
Condition failed
```

## Mistake 2 – Forgetting the zero case

Incomplete:

```js
let num = 0;

if (num > 0) {
    console.log("Positive");
} else {
    console.log("Negative");
}
```

Output:

```text
Negative
```

Correct:

```js
let num = 0;

if (num > 0) {
    console.log("Positive");
} else if (num < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}
```

Output:

```text
Zero
```

## Mistake 3 – Incorrect condition order

When using numeric ranges, order conditions carefully. A broad condition can match before a more specific one.

## Mistake 4 – Forgetting `break` in `switch`

Without `break`, execution may continue into following cases. Check whether fall-through is intentional.

## Mistake 5 – Making ternary expressions too complex

If a ternary expression is difficult to read, use `if...else` instead.

---

# Part 11: Coding exercises

Write your answers in `exercises.js`. Solve each question yourself before running the code.

## Level 1 – Beginner

1. **Positive, negative, or zero:** Given a number, print whether it is positive, negative, or zero.
2. **Even or odd:** Use the modulus operator and `if...else` to determine whether a number is even or odd.
3. **Age eligibility:** Check whether a person is at least 18 years old.
4. **Greater of two numbers:** Given two numbers, print the larger number. Also handle the case where both are equal.

## Level 2 – Intermediate

5. **Largest of three numbers:** Given three numbers, determine the largest. Handle equal values too.
6. **Grade calculator:** Classify marks using the Day 3 grading ranges. Reject values below 0 or above 100.
7. **Nested login checks:** Check username, password, and account status in order. Print a suitable message for the first failed check.
8. **Offer eligibility:** A user qualifies if they are a member OR have a coupon. Use `||`.
9. **Day of the week:** Use `switch` to convert a number from 1 to 7 into a day name. Use `default` for invalid input.

## Level 3 – Advanced

10. **Simple calculator using `switch`:** Given two numbers and an operator (`+`, `-`, `*`, `/`), perform the requested calculation. Handle division by zero and invalid operators.
11. **Ternary classification:** Use a ternary expression to classify a number as even or odd. Then explain how the expression works.
12. **Predict the output:** Create and trace examples that combine `if...else if`, logical operators, and truthy/falsy values. Write predicted outputs in comments before running them.

---

# Part 12: Daily DSA practice

Solve at least two DSA problems every day. Write your solutions in `dsa.js`.

## DSA Problem 1 – Leap Year

Given a year, determine whether it is a leap year.

Rules:

- A year divisible by 400 is a leap year.
- Otherwise, a year divisible by 100 is not a leap year.
- Otherwise, a year divisible by 4 is a leap year.
- All other years are not leap years.

Examples:

```text
Input: 2000
Output: Leap year

Input: 1900
Output: Not a leap year

Input: 2024
Output: Leap year

Input: 2023
Output: Not a leap year
```

Hint: Combine `%`, `===`, `&&`, and `||` carefully.

## DSA Problem 2 – Divisible by Both 5 and 11

Given an integer, determine whether it is divisible by both 5 and 11.

Examples:

```text
Input: 55
Output: Divisible by both 5 and 11

Input: 110
Output: Divisible by both 5 and 11

Input: 25
Output: Not divisible by both 5 and 11
```

Hint: Use the modulus operator and logical AND (`&&`).

---

# Part 13: Practical assignment – Student Grade Calculator

Build a **Student Grade Calculator** using JavaScript conditional statements.

Your program should:

1. Store a student's name.
2. Store their marks.
3. Validate that marks are between 0 and 100.
4. If marks are invalid, print an invalid-marks message.
5. If marks are valid, classify the grade using these rules:

| Marks | Grade |
|---:|---|
| 90–100 | A |
| 80–89 | B |
| 70–79 | C |
| 60–69 | D |
| 40–59 | E |
| 0–39 | F |

6. Print the student's name, marks, and grade.
7. Print whether the student passed or failed. For this assignment, marks of 40 or more are a pass.

Example output:

```text
========== STUDENT RESULT ==========

Student Name: Rakesh
Marks: 85
Grade: B
Result: Pass

====================================
```

Try to implement this yourself. Do not copy a completed solution.

---

# Part 14: Git and GitHub practice

Continue using the same repository for the full 90-day journey.

Recommended folder structure:

```text
javascript-backend-90-days/
│
├── day-01/
├── day-02/
│
├── day-03/
│   ├── notesDay3.md
│   ├── notes.md
│   ├── if-else.js
│   ├── switch.js
│   ├── ternary.js
│   ├── exercises.js
│   ├── dsa.js
│   ├── grade-calculator.js
│   └── README.md
│
├── README.md
└── .gitignore
```

After completing your work:

```bash
git status
git add day-03
git commit -m "Complete Day 3 JavaScript conditional statements"
git push
```

You can also commit individual files as you complete them.

---

# Part 15: Day 3 completion checklist

Before moving to Day 4, make sure you can explain these concepts without looking at your notes.

- [ ] I understand conditional statements.
- [ ] I understand how an `if` statement works.
- [ ] I can use `if...else`.
- [ ] I can use `if...else if...else`.
- [ ] I understand how condition order affects the result.
- [ ] I understand nested `if` statements.
- [ ] I can combine conditions with `&&`, `||`, and `!`.
- [ ] I understand `switch`, `case`, `break`, and `default`.
- [ ] I understand fall-through in `switch`.
- [ ] I can use the ternary operator.
- [ ] I know when to choose `if...else`, `switch`, or ternary.
- [ ] I completed all 12 coding exercises.
- [ ] I solved both DSA problems.
- [ ] I completed the Student Grade Calculator.
- [ ] I committed my Day 3 work to GitHub.

**Remember: Don't just read JavaScript. Write JavaScript every day.**
