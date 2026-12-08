# Day 3 – Quick Revision Notes

**Topic:** Conditional Statements and Decision Making

## `if`
Runs a block when a condition is truthy.

```js
if (age >= 18) {
    console.log("Eligible");
}
```

## `if...else`
Chooses between two paths.

```js
if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}
```

## `if...else if...else`
Checks multiple conditions from top to bottom. The first matching block runs.

```js
if (num > 0) {
    console.log("Positive");
} else if (num < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}
```

## Nested `if`
An `if` inside another `if` or `else` block. Use it when a later check depends on an earlier check.

## Logical conditions
- `&&`: both sides must be truthy.
- `||`: at least one side must be truthy.
- `!`: reverses truthiness.

## `switch`
Useful for matching one expression against several exact values. Case matching uses strict equality. Use `break` to prevent accidental fall-through and `default` when no case matches.

## Ternary operator
A concise expression for a simple two-way choice.

```js
let result = age >= 18 ? "Adult" : "Minor";
```

## Choosing a structure

| Situation | Good choice |
|---|---|
| One condition | `if` |
| Two paths | `if...else` |
| Multiple conditions or ranges | `if...else if...else` |
| One expression with many exact values | `switch` |
| Simple two-way value selection | Ternary |

## Common reminders
- Use `===` for comparisons unless loose equality is intentional.
- Do not use `=` when you mean to compare.
- Check numeric ranges in the right order.
- Check zero separately when classifying positive and negative numbers.
- Remember that `switch` uses strict matching.
- Keep ternary expressions simple.
