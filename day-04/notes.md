# Day 4 – Loops and Iteration (Quick Revision)

## Loop types

| Loop | When to use it |
|---|---|
| `for` | When using a counter or a known iteration range |
| `while` | When a condition controls repetition and iteration count may be unknown |
| `do...while` | When the body must execute at least once |

## `for` loop syntax

```js
for (initialization; condition; update) {
    // repeated code
}
```

```js
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

Execution order: initialization runs once; condition is checked; the body runs if true; update runs; return to the condition check; stop when false.

## `while` loop

```js
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}
```

Checks the condition before the body. It can execute zero times.

## `do...while` loop

```js
let i = 1;
do {
    console.log(i);
    i++;
} while (i <= 5);
```

Executes the body at least once. Notice the semicolon after the condition.

## `break` and `continue`

- `break`: exits the nearest loop immediately.
- `continue`: skips the rest of the current iteration and continues with the next iteration.

```js
for (let i = 1; i <= 5; i++) {
    if (i === 3) continue;
    console.log(i);
}
// 1, 2, 4, 5
```

## Nested loops

A loop inside another loop. The inner loop completes its iterations for each outer-loop iteration.

```js
for (let i = 1; i <= 2; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(i, j);
    }
}
```

## Strings and arrays

```js
let word = "Rakesh";
for (let i = 0; i < word.length; i++) {
    console.log(word[i]);
}
```

```js
let numbers = [10, 20, 30];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}
console.log(sum); // 60
```

## Common mistakes

1. Forgetting to update the loop counter can cause an infinite loop.
2. `i < 5` stops before 5; `i <= 5` includes 5.
3. For arrays, use `i < array.length`, not `i <= array.length`.
4. Array and string indexes start at 0.
5. `break` exits; `continue` skips only the current iteration.

## Daily requirements

- Complete the 14 coding exercises.
- Solve at least two DSA problems in `dsa.js`.
- Complete the Number Utility Program.
- Commit the work to Git.

Suggested commit:

```bash
git add day-04
git commit -m "Complete Day 4 JavaScript loops and iteration"
git push
```

For the full lesson, see `notesDay4.md`.
