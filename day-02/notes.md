# Day 2 - JavaScript Operators

**Roadmap:** Day 2 of 90  
**Main topic:** JavaScript Operators  
**Goal:** Learn how to calculate, compare values, combine conditions and convert data types.

> For the complete lesson notes, exercises, DSA tasks, assignment, and checklist, see [`notesDay2.md`](./notesDay2.md).

## Learning checklist

- Arithmetic operators
- Increment and decrement (pre- and post- forms)
- Assignment and compound assignment operators
- Comparison operators
- Logical operators and short-circuit evaluation
- Explicit type conversion and implicit type coercion
- Truthy and falsy values
- Operator precedence

## 1. Arithmetic operators

| Operator | Purpose | Example |
|---|---|---|
| `+` | Addition | `10 + 5` |
| `-` | Subtraction | `10 - 5` |
| `*` | Multiplication | `10 * 5` |
| `/` | Division | `10 / 5` |
| `%` | Remainder (modulus) | `10 % 3` gives `1` |
| `**` | Exponentiation | `2 ** 3` gives `8` |

The `+` operator can also concatenate strings. Other arithmetic operators generally try to convert numeric strings to numbers.

## 2. Increment and decrement

- `value++` (post-increment): the expression produces the old value, then the variable increases by 1.
- `++value` (pre-increment): the variable increases by 1 first, then the expression produces the new value.
- `value--` and `--value` follow the same pattern while decreasing by 1.

## 3. Assignment operators

| Operator | Equivalent form |
|---|---|
| `x += y` | `x = x + y` |
| `x -= y` | `x = x - y` |
| `x *= y` | `x = x * y` |
| `x /= y` | `x = x / y` |
| `x %= y` | `x = x % y` |
| `x **= y` | `x = x ** y` |

## 4. Comparison operators

- `>`, `<`, `>=`, `<=` compare numeric or other comparable values.
- `==` and `!=` allow type coercion as part of comparison.
- `===` and `!==` compare without converting the types; use these by default in most application code.

Example:

```js
10 == "10";  // true
10 === "10"; // false
```

## 5. Logical operators

- `&&` (AND): returns the first falsy operand, or the last operand if all are truthy.
- `||` (OR): returns the first truthy operand, or the last operand if all are falsy.
- `!` (NOT): converts the value to a Boolean and reverses its truthiness.

Therefore, `&&` and `||` do not always return Boolean values.

## 6. Type conversion and coercion

**Explicit conversion** is performed intentionally by the developer:

```js
Number("25");
String(25);
Boolean(1);
parseInt("25.9", 10);
parseFloat("25.9");
```

**Implicit coercion** is performed automatically by JavaScript during an operation:

```js
"10" + 5; // "105"
"10" - 5; // 5
```

Useful conversion results:

| Expression | Result |
|---|---|
| `Number("100")` | `100` |
| `Number("hello")` | `NaN` |
| `Number(null)` | `0` |
| `Number(undefined)` | `NaN` |
| `Number("")` | `0` |
| `String(true)` | `"true"` |

## 7. Truthy and falsy values

The eight falsy values are:

`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, and `NaN`.

All other values are truthy, including `"0"`, `"false"`, `[]`, and `{}`.

Use `Boolean(value)` to test a value's Boolean conversion.

## 8. Operator precedence

Parentheses are evaluated first. Among the common operators covered today, a useful simplified order is:

1. Parentheses `()`
2. Exponentiation `**`
3. Multiplication, division and remainder `*`, `/`, `%`
4. Addition and subtraction `+`, `-`
5. Relational comparisons `<`, `>`, `<=`, `>=`
6. Equality comparisons `==`, `===`, `!=`, `!==`
7. Logical AND `&&`
8. Logical OR `||`
9. Assignment `=`, `+=`, `-=` and related operators

Use parentheses when they make an expression easier to read. This is a simplified reference, not the complete JavaScript precedence table.

## File guide

- `arithmetic.js`: arithmetic, increment/decrement and assignment examples.
- `comparison.js`: comparison operator examples.
- `logical.js`: logical operators, short-circuiting and a login-condition example.
- `type-conversion.js`: explicit conversion and implicit coercion examples.
- `exercises.js`: your 12 Day 2 coding exercises. Complete the TODO sections and predict outputs before running the prediction exercises.
- `dsa.js`: your two daily DSA problems.

## Run your files

From the project root:

```bash
node day-02/arithmetic.js
node day-02/comparison.js
node day-02/logical.js
node day-02/type-conversion.js
node day-02/exercises.js
node day-02/dsa.js
```

Or change the terminal directory into `day-02` and run `node arithmetic.js`, etc.

## Git practice

After completing and testing your work, from the repository root run:

```bash
git status
git add day-02
git commit -m "Complete Day 2 JavaScript operators"
git push
```

Do not commit unfinished code as completed. Make regular, meaningful commits as you work.
