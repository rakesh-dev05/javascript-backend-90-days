# Day 2 – JavaScript Backend Developer Roadmap

**Day:** 2 of 90  
**Level:** Beginner  
**Main topic:** JavaScript Operators  
**Goal:** Learn how to calculate values, compare data, combine conditions, convert data types, and understand how JavaScript evaluates expressions.

These notes follow the Day 2 lesson. The `notes.md` file in this folder is the shorter revision sheet; use this file for the fuller lesson notes.

---

## Today's learning objectives

By the end of Day 2, you should be able to:

1. Explain what operators and operands are.
2. Use arithmetic operators.
3. Understand pre-increment, post-increment, pre-decrement, and post-decrement.
4. Use assignment and compound assignment operators.
5. Compare values with comparison operators.
6. Explain the difference between `==` and `===`.
7. Use logical AND, OR, and NOT.
8. Understand short-circuit evaluation and why `&&` and `||` can return operands.
9. Perform explicit type conversion and recognize implicit type coercion.
10. Identify truthy and falsy values.
11. Understand the operator precedence used in today's examples.
12. Solve coding problems independently.

## Suggested timetable

| Time | Topic |
|---|---|
| 11:00–11:30 | Introduction to operators |
| 11:30–12:30 | Arithmetic operators |
| 12:30–1:00 | Assignment operators |
| 1:00–2:00 | Practice and break |
| 2:00–3:00 | Comparison operators |
| 3:00–4:00 | Logical operators |
| 4:00–5:00 | Type conversion and coercion |
| 5:00–6:00 | Truthy, falsy, and operator precedence |
| 6:00–7:00 | Coding exercises, DSA, and revision |

---

# Part 1: What are operators?

An **operator** is a symbol or keyword that performs an operation on one or more values.

```js
let a = 10;
let b = 20;

let result = a + b;
console.log(result); // 30
```

- `a` and `b` are **operands**: the values an operator works with.
- `+` is the **operator**.
- `30` is the result of the expression.

The `=` in `let result = a + b` is an assignment operator. The `+` performs addition in this example.

## Main operator categories covered today

| Category | Purpose |
|---|---|
| Arithmetic | Perform mathematical operations |
| Increment/decrement | Increase or decrease a value by one |
| Assignment | Assign a value to a variable |
| Comparison | Compare values and produce a Boolean result |
| Logical | Combine conditions or reverse truthiness |

---

# Part 2: Arithmetic operators

Arithmetic operators perform mathematical calculations.

| Operator | Name | Example | Result |
|---|---|---:|---:|
| `+` | Addition | `10 + 5` | `15` |
| `-` | Subtraction | `10 - 5` | `5` |
| `*` | Multiplication | `10 * 5` | `50` |
| `/` | Division | `10 / 5` | `2` |
| `%` | Remainder (modulus) | `10 % 3` | `1` |
| `**` | Exponentiation | `2 ** 3` | `8` |

## 2.1 Addition (`+`)

```js
let num1 = 10;
let num2 = 20;

console.log(num1 + num2); // 30
```

The `+` operator adds numbers. It can also concatenate strings; that behaviour is explained in the type coercion section.

## 2.2 Subtraction (`-`)

```js
let num1 = 30;
let num2 = 10;

console.log(num1 - num2); // 20
```

## 2.3 Multiplication (`*`)

```js
let price = 100;
let quantity = 5;

console.log(price * quantity); // 500
```

Backend example: multiplying a product price by its quantity in a shopping cart.

## 2.4 Division (`/`)

```js
let totalMarks = 400;
let subjects = 5;

console.log(totalMarks / subjects); // 80
console.log(10 / 3); // 3.3333333333333335
```

JavaScript division can produce a decimal result.

## 2.5 Modulus (`%`)

The modulus operator returns the **remainder** after division. It does not directly calculate a percentage.

```js
console.log(10 % 3); // 1
console.log(12 % 3); // 0
```

A common use is checking whether an integer is even or odd:

```js
let num = 10;

if (num % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}
```

- If `num % 2` is `0`, the number is even.
- Otherwise, it is odd.

## 2.6 Exponentiation (`**`)

The exponentiation operator raises a number to a power.

```js
console.log(2 ** 3); // 8: 2 * 2 * 2
console.log(5 ** 2); // 25: 5 * 5
```

---

# Part 3: Increment and decrement operators

Increment and decrement change a variable by exactly one.

## 3.1 Increment (`++`)

```js
let count = 5;
count++;

console.log(count); // 6
```

`count++` is a standalone statement here. It increases `count` by one. It is equivalent to `count = count + 1` for this use.

There are two forms when the expression's value is used:

### Post-increment (`value++`)

The expression produces the old value; the variable is then incremented.

```js
let num = 5;
let result = num++;

console.log(result); // 5
console.log(num);    // 6
```

### Pre-increment (`++value`)

The variable is incremented first; the expression produces the new value.

```js
let num = 5;
let result = ++num;

console.log(result); // 6
console.log(num);    // 6
```

| Pre-increment | Post-increment |
|---|---|
| `++num` | `num++` |
| Increments first | Produces old value first |
| Expression produces new value | Expression produces old value |

## 3.2 Decrement (`--`)

Decrement decreases a variable by one.

```js
let count = 10;
count--;
console.log(count); // 9
```

The same pre/post distinction applies:

```js
let a = 10;
let firstResult = --a;
console.log(firstResult); // 9
console.log(a);           // 9

let b = 10;
let secondResult = b--;
console.log(secondResult); // 10
console.log(b);            // 9
```

**Remember:** When increment or decrement is used inside a larger expression, carefully track both (1) the value produced by the expression and (2) the variable's updated value.

---

# Part 4: Assignment operators

The basic assignment operator `=` assigns a value to a variable.

```js
let age = 25;
```

Do not confuse assignment `=` with equality comparison `==` or strict equality comparison `===`.

## Compound assignment operators

Compound assignment operators combine an operation with assignment.

| Operator | Example | Equivalent form |
|---|---|---|
| `=` | `num = 10` | Assign `10` |
| `+=` | `num += 5` | `num = num + 5` |
| `-=` | `num -= 5` | `num = num - 5` |
| `*=` | `num *= 5` | `num = num * 5` |
| `/=` | `num /= 5` | `num = num / 5` |
| `%=` | `num %= 5` | `num = num % 5` |
| `**=` | `num **= 2` | `num = num ** 2` |

Examples:

```js
let num = 10;
num += 5;
console.log(num); // 15

num *= 2;
console.log(num); // 30

num -= 10;
console.log(num); // 20
```

---

# Part 5: Comparison operators

Comparison operators compare two values. A comparison expression produces a Boolean result: `true` or `false`.

| Operator | Meaning |
|---|---|
| `>` | Greater than |
| `<` | Less than |
| `>=` | Greater than or equal to |
| `<=` | Less than or equal to |
| `==` | Loose equality; may convert types before comparing |
| `===` | Strict equality; checks type and value without coercion |
| `!=` | Loose inequality; may convert types before comparing |
| `!==` | Strict inequality; checks type and value without coercion |

## 5.1 Relational comparison: comparing two numbers

Let's begin with two Number values:

```js
let a = 15;
let b = 20;

console.log(a == b);
```

Output:

```text
false
```

**Step-by-step explanation:**

1. `a` contains the Number value `15`.
2. `b` contains the Number value `20`.
3. Both operands are already Numbers, so no type conversion is needed.
4. Loose equality compares their values: `15` is not equal to `20`.
5. Therefore, the result is `false`.

**Important:** `==` allows type conversion when necessary. It does not make two different values equal.

## 5.2 Loose equality (`==`): String compared with Number

Now change the first value to a string:

```js
let a = "20";
let b = 20;

console.log(a == b);
```

Output:

```text
true
```

**Step-by-step explanation:**

1. `a` contains the String value `"20"`.
2. `b` contains the Number value `20`.
3. The data types are different: String and Number.
4. Loose equality (`==`) applies JavaScript's type-conversion rules.
5. In this example, the string `"20"` is converted for the comparison.
6. The comparison is effectively `20 == 20`, so the result is `true`.

**Remember:** Loose equality may convert types before comparing. The values must still be equal after the applicable conversion.

## 5.3 Strict equality (`===`): String compared with Number

Strict equality does not convert the operands to make their types match.

```js
let a = "20";
let b = 20;

console.log(a === b);
```

Output:

```text
false
```

**Step-by-step explanation:**

1. `a` is a String: `"20"`.
2. `b` is a Number: `20`.
3. Strict equality checks both type and value.
4. The types are different, so the comparison returns `false`.
5. JavaScript does not convert the String into a Number for `===`.

## 5.4 Strict equality (`===`): same type and same value

```js
let a = 20;
let b = 20;

console.log(a === b);
```

Output:

```text
true
```

**Step-by-step explanation:**

1. `a` contains the Number value `20`.
2. `b` contains the Number value `20`.
3. Both operands have the same type: Number.
4. Both operands have the same value: `20`.
5. Therefore, strict equality returns `true`.

## 5.5 Loose inequality (`!=`)

Loose inequality asks whether two values are not equal. It may apply type conversion, just like `==`.

```js
let a = 15;
let b = 20;

console.log(a != b);
```

Output:

```text
true
```

**Step-by-step explanation:**

1. `a` contains the Number value `15`.
2. `b` contains the Number value `20`.
3. Both operands have the same data type: Number.
4. The values are different: `15` is not equal to `20`.
5. The `!=` operator checks whether the values are not equal.
6. Therefore, the expression returns `true`.

**Important:** `!=` is loose inequality, so it can apply type conversion when the operands have different types. In this example, both values are already Numbers, so no type conversion is needed.

Another example:

```js
console.log("20" != 20);
```

Output:

```text
false
```

**Why?** Loose equality considers `"20"` and `20` equal after its applicable conversion rules. `!=` is the opposite of that loose-equality result, so it returns `false`.

## 5.6 Strict inequality (`!==`)

Strict inequality returns `true` when the operands are not equal in type or value.

```js
let a = "20";
let b = 20;

console.log(a !== b);
```

Output:

```text
true
```

**Step-by-step explanation:**

1. `a` is a String.
2. `b` is a Number.
3. Their types are different.
4. Strict inequality does not convert either value.
5. Therefore, the operands are strictly different and the result is `true`.

## 5.7 Complete comparison table

| Comparison | Result | Reason |
|---|---|---|
| `15 == 20` | `false` | Both are Numbers, but their values are different. |
| `"20" == 20` | `true` | Loose equality applies type conversion for this comparison. |
| `"20" === 20` | `false` | String and Number are different types. |
| `20 === 20` | `true` | Same type and same value. |
| `15 != 20` | `true` | The two numeric values are different. |
| `"20" !== 20` | `true` | Strict inequality detects their different types. |

### Quick visual revision

- `==` checks equality after applying its comparison rules, which may include type conversion.
- `===` checks equality without converting the types.
- `!=` is the opposite of loose equality.
- `!==` is the opposite of strict equality.

**Recommendation:** Prefer `===` and `!==` in normal application code. Use `==` and `!=` only when you deliberately want loose-equality conversion behaviour.

### Backend example: age eligibility

```js
let age = 20;
let minimumAge = 18;
let canRegister = age >= minimumAge;

console.log(canRegister);
```

Output:

```text
true
```

**Step-by-step explanation:**

1. The user's age is `20`.
2. The minimum required age is `18`.
3. The `>=` operator checks whether `20` is greater than or equal to `18`.
4. The condition is true, so `canRegister` becomes `true`.

This kind of comparison is useful when validating conditions in backend applications.

---

# Part 6: Logical operators

Logical operators combine conditions or reverse a value's truthiness.

| Operator | Name | Behaviour |
|---|---|---|
| `&&` | AND | Returns the first falsy operand, or the last operand if all are truthy |
| `||` | OR | Returns the first truthy operand, or the last operand if all are falsy |
| `!` | NOT | Converts the operand to Boolean and reverses it |

## 6.1 Logical AND (`&&`)

AND requires both conditions to be truthy for the overall condition to be truthy.

| First condition | Second condition | Result |
|---|---|---|
| `true` | `true` | `true` |
| `true` | `false` | `false` |
| `false` | `true` | `false` |
| `false` | `false` | `false` |

```js
let age = 25;
let hasLicense = true;

console.log(age >= 18 && hasLicense); // true
```

## 6.2 Logical OR (`||`)

OR is truthy when at least one condition is truthy.

```js
let isAdmin = false;
let isModerator = true;

console.log(isAdmin || isModerator); // true
```

## 6.3 Logical NOT (`!`)

NOT reverses the Boolean interpretation of a value and always produces a Boolean.

```js
let isLoggedIn = true;

console.log(!isLoggedIn); // false
console.log(!0);          // true
```

## 6.4 Short-circuit evaluation and returned operands

In JavaScript, `&&` and `||` do **not** always return `true` or `false`. They return one of their operands.

For `&&`:
- It returns the first falsy operand it finds.
- If every operand is truthy, it returns the last operand.

```js
console.log(10 && 20); // 20
console.log(10 && 0);  // 0
```

For `||`:
- It returns the first truthy operand it finds.
- If every operand is falsy, it returns the last operand.

```js
console.log(0 || 20);  // 20
console.log(10 || 20); // 10
```

Connect this to string expressions:

```js
let str = "hello";
let result = str.split("").reverse().join("") && str;

console.log(result); // "hello"
```

The reversed string `"olleh"` is truthy, so `&&` evaluates and returns the right operand, `str`, which is `"hello"`.

Backend example:

```js
let username = "rakesh";
let password = "12345";
let isAccountActive = true;

let canLogin = Boolean(username) && Boolean(password) && isAccountActive;
console.log(canLogin); // true
```

This is a learning example; real authentication must also verify credentials securely on the server.

---

# Part 7: Type conversion and type coercion

JavaScript operations sometimes involve values of different types. Distinguish between explicit conversion and automatic coercion.

## 7.1 Explicit type conversion

**Type conversion** means the developer intentionally converts a value.

### `Number()`

```js
console.log(Number("100"));     // 100
console.log(Number("25.5"));    // 25.5
console.log(Number(true));      // 1
console.log(Number(false));     // 0
console.log(Number(null));      // 0
console.log(Number(undefined)); // NaN
console.log(Number("hello"));   // NaN
console.log(Number(""));        // 0
```

`NaN` means Not-a-Number. It is a special numeric value; `typeof NaN` is `"number"`.

### `String()`

```js
console.log(String(100));  // "100"
console.log(String(true)); // "true"
console.log(String(null)); // "null"
```

### `Boolean()`

```js
console.log(Boolean(1));       // true
console.log(Boolean(0));       // false
console.log(Boolean("hello"));// true
console.log(Boolean(""));     // false
```

### `parseInt()`

`parseInt()` parses an integer from the beginning of a string. Use radix `10` when parsing decimal integers explicitly.

```js
console.log(parseInt("100", 10));   // 100
console.log(parseInt("25.99", 10));// 25
console.log(parseInt("100px", 10));// 100
```

### `parseFloat()`

`parseFloat()` parses a floating-point number from the beginning of a string.

```js
console.log(parseFloat("25.99")); // 25.99
console.log(parseFloat("50.5px"));// 50.5
```

### `Number()` vs `parseInt()` vs `parseFloat()`

| Function | Example | Result |
|---|---|---|
| `Number()` | `Number("25.5")` | `25.5` |
| `parseInt()` | `parseInt("25.5", 10)` | `25` |
| `parseFloat()` | `parseFloat("25.5")` | `25.5` |
| `Number()` | `Number("25px")` | `NaN` |
| `parseInt()` | `parseInt("25px", 10)` | `25` |

`Number()` attempts to convert the whole string. The parsing functions can parse a numeric prefix.

## 7.2 Implicit type coercion

**Type coercion** happens when JavaScript automatically converts a value as part of evaluating an expression.

```js
console.log("10" + 5); // "105"
console.log("10" - 5); // 5
console.log("10" * 5); // 50
console.log("10" / 5); // 2
console.log("10" % 3); // 1
```

The `+` operator can concatenate strings. In the other examples, JavaScript converts the numeric string to a number for the arithmetic operation.

### Evaluation order matters with `+`

```js
console.log("5" + 2 + 3); // "523"
console.log(5 + 2 + "3"); // "73"
```

Explanation:

```js
"5" + 2  // "52"
"52" + 3 // "523"

5 + 2    // 7
7 + "3"  // "73"
```

---

# Part 8: Truthy and falsy values

A value is **falsy** if it behaves like `false` when JavaScript converts it to a Boolean in a Boolean context. Values not on the falsy list are truthy.

## 8.1 The eight falsy values

The eight standard falsy values are:

1. `false`
2. `0`
3. `-0`
4. `0n`
5. `""` (empty string)
6. `null`
7. `undefined`
8. `NaN`

```js
console.log(Boolean(false));     // false
console.log(Boolean(0));         // false
console.log(Boolean(-0));        // false
console.log(Boolean(0n));        // false
console.log(Boolean(""));        // false
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));       // false
```

## 8.2 Examples of truthy values

Examples of truthy values include:

```js
console.log(Boolean(1));       // true
console.log(Boolean(-1));      // true
console.log(Boolean("hello"));// true
console.log(Boolean("0"));    // true
console.log(Boolean("false"));// true
console.log(Boolean([]));      // true
console.log(Boolean({}));      // true
```

Important differences:

- `""` is falsy, but `"0"` and `"false"` are truthy because they are non-empty strings.
- `[]` is truthy, even though it is an empty array.
- `{}` is truthy, even though it is an empty object.

## 8.3 Using truthiness in a condition

```js
let username = "";

if (username) {
    console.log("Username provided");
} else {
    console.log("Username is missing");
}
```

Output: `Username is missing` because an empty string is falsy.

---

# Part 9: Operator precedence

**Operator precedence** determines which operator is evaluated first when an expression contains different operators. Parentheses can make the intended order explicit.

```js
let result = 10 + 5 * 2;
console.log(result); // 20
```

Multiplication is evaluated before addition:

```text
10 + 5 * 2
10 + 10
20
```

Parentheses change the order:

```js
let result = (10 + 5) * 2;
console.log(result); // 30
```

## Simplified precedence for the operators covered today

This is a study guide for the operators used in this lesson, not the complete JavaScript precedence table.

| General order (higher first) | Operators |
|---|---|
| 1 | Parentheses / grouping `()` |
| 2 | Postfix increment and decrement `value++`, `value--` |
| 3 | Exponentiation `**` |
| 4 | Prefix increment/decrement and logical NOT `++value`, `--value`, `!` |
| 5 | Multiplication, division, remainder `*`, `/`, `%` |
| 6 | Addition and subtraction `+`, `-` |
| 7 | Relational comparisons `<`, `>`, `<=`, `>=` |
| 8 | Equality comparisons `==`, `===`, `!=`, `!==` |
| 9 | Logical AND `&&` |
| 10 | Logical OR `||` |
| 11 | Assignment `=`, `+=`, `-=`, etc. |

A detail to remember: exponentiation binds more tightly than unary minus. For example, `-(2 ** 2)` is `-4`; `(-2) ** 2` is `4`. Prefer parentheses when an expression is not immediately clear.

Example combining arithmetic, comparisons, and logical operators:

```js
let result = 10 + 5 * 2 > 15 && 20 / 2 === 10;
console.log(result); // true
```

Evaluation:

```text
10 + 5 * 2 > 15 && 20 / 2 === 10
10 + 10 > 15 && 10 === 10
20 > 15 && true
true && true
true
```

---

# Part 10: Important concepts to remember

1. `=` assigns a value; it does not test equality.
2. `%` returns the remainder, not a percentage.
3. `value++` produces the old value in an expression, then increments the variable.
4. `++value` increments first, then produces the new value.
5. Compound assignment such as `+=` combines an operation with assignment.
6. `==` may perform type conversion; `===` does not coerce the types.
7. Prefer `===` and `!==` for most application comparisons.
8. `&&` returns the first falsy operand, or the final operand if all are truthy.
9. `||` returns the first truthy operand, or the final operand if all are falsy.
10. `!` returns a Boolean.
11. Explicit conversion is performed by the developer using tools such as `Number()`, `String()`, and `Boolean()`.
12. Implicit coercion happens automatically during certain operations.
13. The eight standard falsy values are `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, and `NaN`.
14. Empty arrays and empty objects are truthy.
15. Parentheses make complicated expressions easier to read and verify.

---

# Part 11: Coding exercises

Complete the questions in `exercises.js`. Solve them yourself before checking the output in Node.js.

## Level 1 – Beginner

1. **Arithmetic operations:** Declare `num1 = 10` and `num2 = 20`. Print addition, subtraction, multiplication, division, modulus, and exponentiation results.
2. **Increment and decrement:** Predict the output of the supplied pre/post increment and decrement code. Track the variable after every statement.
3. **Comparison operators:** With `a = 15` and `b = 20`, test `>`, `<`, `>=`, `<=`, `==`, `===`, `!=`, and `!==`.
4. **Even or odd:** Use `%` to determine whether a number is even or odd.
5. **Type conversion:** Convert `"100"`, `"25.5"`, `true`, and `false` to Numbers and print their types.

## Level 2 – Intermediate

6. **Predict the output:** Work through the string and number expressions using `+`, `-`, `*`, and evaluation order.
7. **Logical operators:** Predict the results of Boolean AND, OR, NOT, and short-circuit expressions.
8. **Truthy and falsy:** Check Boolean conversion for numbers, strings, `null`, `undefined`, arrays, objects, and `NaN`.

## Level 3 – Advanced

9. **Age eligibility:** Check whether a person's age is at least 18.
10. **Login validation:** Check that the username and password are not empty and the account is active.
11. **Predict the output:** Trace `a++`, `++b`, and the final values in the combined expression.
12. **Operator precedence:** Predict the results of the supplied arithmetic, comparison, and logical expressions.

**Practice rule:** For every prediction exercise, write your expected output in a comment first. Then run the code and compare your prediction with the actual output.

---

# Part 12: Daily DSA practice

DSA practice is compulsory: solve at least two problems every day. Put today's solutions in `dsa.js`.

## DSA Problem 1 – Largest of three numbers

Given three numbers, find the largest number.

Example:

```text
Input:
a = 10
b = 25
c = 15

Output:
25
```

Hint: Use comparison operators and conditional statements.

## DSA Problem 2 – Positive, negative, or zero

Given a number `n`, determine whether it is positive, negative, or zero.

Example:

```text
Input: n = -5
Output: "Negative"
```

Hint: Use `if`, `else if`, and `else`.

---

# Part 13: Practical assignment – Shopping Bill Calculator

Build a small program that calculates a shopping bill.

Your program should:

1. Store a product name.
2. Store its price.
3. Store the quantity.
4. Calculate the total price.
5. Apply a discount of ₹100.
6. Calculate the final amount.
7. Print the bill clearly.

Sample output:

```text
========== SHOPPING BILL ==========

Product: Keyboard
Price: 500
Quantity: 2

Total Price: 1000
Discount: 100
Final Amount: 900

===================================
```

Use appropriate variables and arithmetic operators. Save this assignment in `exercises.js` or in a separate `shopping-bill.js` file if you prefer to keep the assignment independent.

---

# Part 14: Git and GitHub practice

Continue using one Git repository for the complete 90-day journey. Keep your Day 2 work inside the `day-02` folder and make meaningful commits as you complete sections.

From the repository root:

```bash
git status
git add day-02
git commit -m "Complete Day 2 JavaScript operators"
git push
```

You can make smaller commits while learning, for example:

```bash
git add day-02/arithmetic.js
git commit -m "Add Day 2 arithmetic operator examples"
```

Only use a completion commit message after the relevant work is actually completed.

---

# Part 15: Day 2 completion checklist

Before moving to Day 3, check that you can explain these concepts without looking at your notes.

- [ ] I understand arithmetic operators.
- [ ] I understand increment and decrement.
- [ ] I can explain pre-increment versus post-increment.
- [ ] I understand assignment and compound assignment operators.
- [ ] I understand comparison operators.
- [ ] I can explain `==` versus `===`.
- [ ] I understand logical AND, OR, and NOT.
- [ ] I understand why `&&` and `||` can return operands.
- [ ] I understand explicit type conversion and implicit type coercion.
- [ ] I can identify the eight standard falsy values.
- [ ] I understand operator precedence in today's examples.
- [ ] I completed all 12 coding exercises.
- [ ] I solved both DSA problems.
- [ ] I completed the Shopping Bill Calculator.
- [ ] I committed my Day 2 work to GitHub.

**Remember: Don't just read JavaScript. Write JavaScript every day.**
