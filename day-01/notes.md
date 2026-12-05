# Day 1 -- JavaScript Backend Developer Roadmap

**Day:** 1 of 90\
**Level:** Beginner\
**Main topic:** Variables and Data Types\
**Goal:** Build strong JavaScript fundamentals for a future Node.js
Backend Developer role.

------------------------------------------------------------------------

## Today's Learning Objectives

By the end of Day 1, you should be able to:

1.  Understand what JavaScript is and how it executes.
2.  Understand variables and how they store values.
3.  Differentiate between `var`, `let`, and `const`.
4.  Explain declaration, initialization, and reassignment.
5.  Understand JavaScript's data types.
6.  Differentiate primitive and non-primitive values.
7.  Use the `typeof` operator.
8.  Solve beginner, intermediate, and advanced coding problems.

## Suggested Timetable

  Time           Topic
  -------------- -------------------------------
  11:00--11:30   JavaScript introduction
  11:30--12:15   Variables and memory concepts
  12:15--1:00    `var`, `let`, `const`
  1:00--2:00     Practice and break
  2:00--3:00     JavaScript data types
  3:00--4:00     Primitive vs. reference types
  4:00--5:00     Coding exercises
  5:00--6:00     DSA basics
  6:00--7:00     Assignment and revision

------------------------------------------------------------------------

# Part 1: What Is JavaScript?

JavaScript is a high-level, dynamically typed programming language used
to create interactive applications.

JavaScript is not limited to browsers. It can be used for:

-   Frontend development using React.
-   Backend development using Node.js.
-   Mobile applications.
-   Desktop applications.
-   Real-time applications such as chat systems.

**For this backend journey:** JavaScript with Node.js will be used to
build server-side applications.

### How JavaScript Executes

JavaScript code is executed by a JavaScript engine.

-   Chrome uses the V8 engine.
-   Node.js uses the V8 engine.

A simplified execution flow:

1.  You write JavaScript code.
2.  The JavaScript engine parses and processes it.
3.  The engine executes the code.
4.  You get the output.

``` js
let name = "Rakesh";

console.log(name);
```

Output:

``` text
Rakesh
```

The execution process will be explored in more depth when studying
Node.js and the event loop.

------------------------------------------------------------------------

# Part 2: What Is a Variable?

A variable is a named identifier that allows us to access a value in a
program. Think of it as a labelled container.

``` js
let age = 25;
```

In this statement:

-   `let` --- keyword used to declare a variable.
-   `age` --- variable name.
-   `=` --- assignment operator.
-   `25` --- value assigned to the variable.

``` js
console.log(age);
```

Output:

``` text
25
```

JavaScript looks up the variable named `age` and retrieves its current
value.

Variables can store different kinds of values:

``` js
let username = "Rakesh";
let age = 25;
let salary = 30000;

console.log(username);
console.log(age);
console.log(salary);
```

Output:

``` text
Rakesh
25
30000
```

------------------------------------------------------------------------

# Part 3: Variable Declaration, Initialization, and Reassignment

These three terms are important. Do not confuse them.

## 1. Declaration

Creating a variable without assigning a value:

``` js
let age;
```

The variable has been declared. Its value is automatically `undefined`.

## 2. Initialization

Giving a variable its first value:

``` js
let age = 25;
```

The variable is declared and initialized in the same statement.

## 3. Reassignment

Changing the existing value of a variable:

``` js
let age = 25;

age = 30;

console.log(age);
```

Output:

``` text
30
```

Notice that `let` is not written again during reassignment.

### Step-by-Step Example

``` js
let age;

age = 25;

age = 30;

console.log(age);
```

  Step   Statement             Value of `age`
  ------ --------------------- ----------------
  1      `let age;`            `undefined`
  2      `age = 25;`           `25`
  3      `age = 30;`           `30`
  4      `console.log(age);`   Prints `30`

**Remember:**

-   Declaration = creating a variable.
-   Initialization = assigning its first value.
-   Reassignment = changing its value.

------------------------------------------------------------------------

# Part 4: `var`, `let`, and `const`

JavaScript provides three keywords for declaring variables:

1.  `var`
2.  `let`
3.  `const`

Although all three declare variables, they behave differently.

## 4.1 `var`

`var` is the older way of declaring variables in JavaScript.

``` js
var age = 25;

console.log(age);
```

Output:

``` text
25
```

You can reassign a `var` variable:

``` js
var age = 25;

age = 30;

console.log(age);
```

Output:

``` text
30
```

You can also redeclare it:

``` js
var age = 25;

var age = 30;

console.log(age);
```

Output:

``` text
30
```

This redeclaration behavior can cause problems in larger applications.

## 4.2 `let`

`let` was introduced in ES6 (2015).

``` js
let age = 25;

age = 30;

console.log(age);
```

Output:

``` text
30
```

You can reassign a `let` variable. However, you cannot redeclare the
same variable in the same scope:

``` js
let age = 25;

let age = 30; // SyntaxError
```

Error:

``` text
SyntaxError: Identifier 'age' has already been declared
```

## 4.3 `const`

`const` is used when you do not want to reassign a variable.

``` js
const age = 25;

console.log(age);
```

Output:

``` text
25
```

You cannot reassign it:

``` js
const age = 25;

age = 30; // TypeError
```

Error:

``` text
TypeError: Assignment to constant variable.
```

You must initialize a `const` variable when declaring it:

``` js
const age; // SyntaxError
```

## 4.4 Comparison: `var` vs. `let` vs. `const`

  Feature                       `var`   `let`   `const`
  ----------------------------- ------- ------- ---------
  Reassignment                  Yes     Yes     No
  Redeclaration in same scope   Yes     No      No
  Block-scoped                  No      Yes     Yes
  Function-scoped               Yes     Yes     Yes
  Must initialize immediately   No      No      Yes
  Hoisted                       Yes     Yes     Yes

### Recommendation

In modern JavaScript:

-   Use `const` by default.
-   Use `let` when reassignment is required.
-   Avoid `var` in modern code unless working with legacy code.

------------------------------------------------------------------------

# Part 5: Understanding Scope

Scope determines where a variable can be accessed in your code.

## 5.1 Global Scope

A variable declared outside functions and blocks can generally be
accessed throughout its accessible program scope.

``` js
const username = "Rakesh";

function greet() {
    console.log(username);
}

greet();

console.log(username);
```

Output:

``` text
Rakesh
Rakesh
```

## 5.2 Function Scope

Variables declared with `var` inside a function are accessible within
that function, but not outside it.

``` js
function test() {
    var age = 25;

    console.log(age);
}

test();

console.log(age);
```

The first `console.log` prints `25`. The final statement causes:

``` text
ReferenceError: age is not defined
```

## 5.3 Block Scope

A block is code written inside `{ }`, such as an `if` statement or loop.

`let` and `const` are block-scoped:

``` js
if (true) {
    let age = 25;
    const name = "Rakesh";
}

console.log(age);  // ReferenceError
console.log(name); // ReferenceError
```

But `var` is not block-scoped:

``` js
if (true) {
    var age = 25;
}

console.log(age);
```

Output:

``` text
25
```

## Hoisting and the Temporal Dead Zone (TDZ)

These concepts will be studied in detail on Day 6. For now, understand
the basic difference.

With `var`:

``` js
console.log(a);

var a = 10;
```

Output:

``` text
undefined
```

With `let`:

``` js
console.log(b);

let b = 20;
```

This produces a `ReferenceError`.

Why? `var` is initialized with `undefined` during declaration
processing, while `let` and `const` remain uninitialized until their
declarations execute. The period before initialization is called the
**Temporal Dead Zone (TDZ)**.

------------------------------------------------------------------------

# Part 6: JavaScript Data Types

A data type tells JavaScript what kind of value a variable holds.

``` js
let age = 25;
let name = "Rakesh";
let isDeveloper = true;
```

JavaScript has seven primitive types and one non-primitive category:
Object.

## 6.1 The Seven Primitive Types

1.  String
2.  Number
3.  Boolean
4.  Undefined
5.  Null
6.  BigInt
7.  Symbol

## 6.2 String

A string represents text. Strings can use single quotes, double quotes,
or backticks.

``` js
let firstName = "Rakesh";
let city = 'Delhi';
let message = `Hello World`;

console.log(firstName);
console.log(city);
console.log(message);
```

Output:

``` text
Rakesh
Delhi
Hello World
```

Strings can contain letters, numbers, spaces, and special characters.

``` js
let mobile = "9876543210";
let password = "abc123";
```

`"9876543210"` is a string, not a number, because it is enclosed in
quotes. This distinction is useful when handling phone numbers, email
addresses, and user input in backend applications.

## 6.3 Number

JavaScript uses one main numeric type called `Number`. It supports
integers, decimal numbers, negative numbers, and floating-point values.

``` js
let age = 25;
let price = 499.99;
let temperature = -5;

console.log(typeof age);
console.log(typeof price);
console.log(typeof temperature);
```

Output:

``` text
number
number
number
```

Special numeric values:

``` js
console.log(10 / 0);
console.log(-10 / 0);
console.log("hello" / 2);
```

Output:

``` text
Infinity
-Infinity
NaN
```

`NaN` means **Not-a-Number**.

An interesting fact:

``` js
console.log(typeof NaN);
```

Output:

``` text
number
```

Although its name says Not-a-Number, JavaScript classifies it as a
Number.

## 6.4 Boolean

Boolean has only two possible values:

-   `true`
-   `false`

``` js
let isLoggedIn = true;
let isAdmin = false;

console.log(isLoggedIn);
console.log(isAdmin);
```

Output:

``` text
true
false
```

Backend example:

``` js
const user = {
    name: "Rakesh",
    isVerified: true,
    isBlocked: false
};
```

A backend can use Boolean values to determine whether a user is verified
or blocked.

## 6.5 Undefined

`undefined` means a variable has been declared but has not yet been
assigned a value.

``` js
let age;

console.log(age);
console.log(typeof age);
```

Output:

``` text
undefined
undefined
```

A value can be assigned later:

``` js
let username;

username = "Rakesh";

console.log(username);
```

Output:

``` text
Rakesh
```

## 6.6 Null

`null` represents an intentional absence of a value.

``` js
let selectedUser = null;

console.log(selectedUser);
```

Output:

``` text
null
```

Backend example:

``` js
const user = {
    name: "Rakesh",
    profilePicture: null
};
```

Here, `null` means the profile picture is intentionally empty.

### Undefined vs. Null

  Undefined                        Null
  -------------------------------- -----------------------------
  Usually means not assigned       Intentionally empty
  Often occurs automatically       Usually assigned explicitly
  `typeof` returns `"undefined"`   `typeof` returns `"object"`

JavaScript quirk:

``` js
console.log(typeof null);
```

Output:

``` text
object
```

This is a historical JavaScript behavior. `null` is not actually an
object.

## 6.7 BigInt

JavaScript's normal `Number` type cannot safely represent every integer.

The largest safe integer is:

``` js
console.log(Number.MAX_SAFE_INTEGER);
```

Output:

``` text
9007199254740991
```

For larger integer values, JavaScript provides `BigInt`.

``` js
let bigNumber = 12345678901234567890n;

console.log(bigNumber);
console.log(typeof bigNumber);
```

Output:

``` text
12345678901234567890n
bigint
```

Notice the `n` at the end.

**Important:** You cannot directly mix BigInt and Number in arithmetic.

``` js
console.log(10n + 20); // TypeError
```

## 6.8 Symbol

`Symbol` creates unique primitive values.

``` js
const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1 === id2);
```

Output:

``` text
false
```

Even though both symbols have the same description, they are unique.

Symbols are useful for unique property keys and certain advanced
JavaScript patterns.

## 6.9 Object

Objects store related data using key-value pairs.

``` js
const user = {
    name: "Rakesh",
    age: 25,
    city: "Delhi"
};

console.log(user.name);
console.log(user.age);
```

Output:

``` text
Rakesh
25
```

Objects are extremely important in backend development because APIs
frequently receive and return JSON objects.

### Arrays Are Also Objects

``` js
const fruits = ["Apple", "Banana", "Mango"];

console.log(fruits[0]);
console.log(typeof fruits);
```

Output:

``` text
Apple
object
```

To check whether a value is an array, use:

``` js
console.log(Array.isArray(fruits));
```

Output:

``` text
true
```

Functions are also objects in JavaScript, although `typeof` functions
returns `"function"`.

------------------------------------------------------------------------

# Part 7: Primitive vs. Non-Primitive Data Types

This is important for understanding JavaScript value and reference
behavior.

## 7.1 Primitive Values

The seven primitive types are:

1.  String
2.  Number
3.  Boolean
4.  Undefined
5.  Null
6.  BigInt
7.  Symbol

When a primitive value is assigned to another variable, the value is
copied.

``` js
let a = 10;
let b = a;

b = 20;

console.log(a);
console.log(b);
```

Output:

``` text
10
20
```

Changing `b` does not change `a`.

## 7.2 Non-Primitive Values

Examples include:

-   Objects
-   Arrays
-   Functions

Consider object assignment:

``` js
let user1 = {
    name: "Rakesh"
};

let user2 = user1;

user2.name = "Rahul";

console.log(user1.name);
console.log(user2.name);
```

Output:

``` text
Rahul
Rahul
```

Both variables refer to the same object.

**Important distinction:**

-   Primitive assignment copies the value.
-   Object assignment copies the reference to the same object.

### Creating a Shallow Copy

You can use the spread operator:

``` js
let user1 = {
    name: "Rakesh"
};

let user2 = { ...user1 };

user2.name = "Rahul";

console.log(user1.name);
console.log(user2.name);
```

Output:

``` text
Rakesh
Rahul
```

Now they are separate top-level objects.

However, spread creates a **shallow copy**. Nested objects are still
shared. Shallow and deep copying will be studied in detail on Day 13.

------------------------------------------------------------------------

# Part 8: The `typeof` Operator

The `typeof` operator tells you the type of a value.

Syntax:

``` js
typeof value
```

Example:

``` js
let name = "Rakesh";
let age = 25;
let isDeveloper = true;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isDeveloper);
```

Output:

``` text
string
number
boolean
```

## Complete `typeof` Reference

  Value            `typeof` output
  ---------------- -----------------
  `"Hello"`        `"string"`
  `100`            `"number"`
  `true`           `"boolean"`
  `undefined`      `"undefined"`
  `null`           `"object"`
  `123n`           `"bigint"`
  `Symbol()`       `"symbol"`
  `{}`             `"object"`
  `[]`             `"object"`
  `function(){}`   `"function"`

### Practice Code

Predict all 11 outputs before running the code:

``` js
console.log(typeof "JavaScript");
console.log(typeof 100);
console.log(typeof 10.5);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof 123n);
console.log(typeof Symbol("id"));
console.log(typeof {});
console.log(typeof []);
console.log(typeof function(){});
```

------------------------------------------------------------------------

# Part 9: Dynamic Typing in JavaScript

JavaScript is dynamically typed. A variable can hold values of different
types during program execution.

``` js
let value = 100;

console.log(typeof value);

value = "Hello";

console.log(typeof value);

value = true;

console.log(typeof value);
```

Output:

``` text
number
string
boolean
```

The same variable can hold different types of values without declaring a
new variable.

This flexibility is useful, but it also means backend applications need
to validate user input carefully.

------------------------------------------------------------------------

# Part 10: Naming Conventions and Best Practices

Variables should have meaningful names.

Bad examples:

``` js
let x = "Rakesh";
let a = 25;
let p = 50000;
```

Better examples:

``` js
let userName = "Rakesh";
let userAge = 25;
let monthlySalary = 50000;
```

## JavaScript Naming Rules

1.  Variable names can contain letters, numbers, `_`, and `$`.
2.  Names cannot start with a number.
3.  Names cannot contain spaces.
4.  JavaScript is case-sensitive.
5.  Reserved keywords cannot be used as variable names.

Examples:

``` js
let userName = "Rakesh"; // Valid
let _age = 25;           // Valid
let $price = 500;        // Valid

// Invalid examples:
// let 1name = "Rakesh";
// let user name = "Rakesh";
```

## Follow camelCase

``` js
let firstName = "Rakesh";
let lastName = "Kumar";
let totalPrice = 5000;
let isUserLoggedIn = true;
```

This is the standard naming style commonly used in JavaScript projects.

------------------------------------------------------------------------

# Part 11: Important Concepts You Must Not Miss

## 1. `const` Does Not Make an Object Immutable

``` js
const user = {
    name: "Rakesh"
};

user.name = "Rahul";

console.log(user.name);
```

Output:

``` text
Rahul
```

This works because `const` prevents reassignment of the variable, but it
does not prevent modifying properties of the referenced object.

Reassigning the variable itself is not allowed:

``` js
const user = {
    name: "Rakesh"
};

user = {
    name: "Rahul"
}; // Error
```

## 2. `const` Arrays Can Be Modified

``` js
const numbers = [10, 20, 30];

numbers.push(40);

console.log(numbers);
```

Output:

``` text
[10, 20, 30, 40]
```

## 3. JavaScript Is Case-Sensitive

``` js
let name = "Rakesh";
let Name = "Rahul";

console.log(name);
console.log(Name);
```

Output:

``` text
Rakesh
Rahul
```

`name` and `Name` are different variables.

## 4. `undefined` and `null` Are Not the Same

``` js
let a;
let b = null;

console.log(a == b);
console.log(a === b);
```

Output:

``` text
true
false
```

Loose equality considers them equal, but strict equality does not.
Equality and type coercion will be explored further on Day 2.

------------------------------------------------------------------------

# Part 12: Day 1 Coding Exercises

**Rule:** Try solving these yourself. Do not immediately search for
solutions. Write the code in VS Code and execute it using Node.js.

## Level 1 -- Beginner

1.  Declare three variables: `firstName`, `lastName`, and `age`. Assign
    appropriate values and print them.
2.  Declare a variable without assigning any value. Print its value and
    check its type.
3.  Create variables containing a string, number, and Boolean. Print
    their values and types.
4.  Declare a variable using `let`, initialize it with `100`, reassign
    it to `200`, and print the result.
5.  Declare a `const` variable named `PI` and assign `3.14159`. Print
    it.
6.  Create a variable named `price` containing `499.99`. Check its data
    type.

## Level 2 -- Intermediate

**7. What will be the output?**

``` js
let a = 10;
let b = a;

b = 50;

console.log(a);
console.log(b);
```

**8. Find the output:**

``` js
let name = "Rakesh";

{
    let name = "Rahul";
    console.log(name);
}

console.log(name);
```

**9. Predict the output:**

``` js
var x = 10;

{
    var x = 20;
}

console.log(x);
```

**10. Find the output and explain why:**

``` js
console.log(typeof null);
console.log(typeof NaN);
console.log(typeof []);
console.log(typeof {});
console.log(typeof function(){});
```

**11. What happens when you execute this code?**

``` js
const user = {
    name: "Rakesh",
    age: 25
};

user.age = 26;

console.log(user);
```

**12. What is the difference between these two statements?**

``` js
let a = "100";
let b = 100;
```

## Level 3 -- Advanced

**13. Predict the output:**

``` js
let x = 10;

{
    let x = 20;

    {
        let x = 30;
        console.log(x);
    }

    console.log(x);
}

console.log(x);
```

**14. Predict the output:**

``` js
let a = {
    value: 10
};

let b = a;

b.value = 50;

a = {
    value: 100
};

console.log(a.value);
console.log(b.value);
```

**15. Identify all the errors in this code and correct them:**

``` js
const userAge;
let 1name = "Rakesh";

var city = "Delhi";
var city = "Mumbai";

const salary = 30000;
salary = 40000;
```

------------------------------------------------------------------------

# Part 13: Day 1 Practical Assignment

## Student Profile Program

**Must complete**

Build a small **Student Profile Program** using JavaScript.

Your program should:

1.  Store student first name and last name.
2.  Store student age.
3.  Store student email.
4.  Store student mobile number.
5.  Store student course name.
6.  Store student enrollment status using Boolean.
7.  Store student marks in five subjects.
8.  Store the total marks.
9.  Store the percentage.
10. Print all student information with appropriate data types.

### Expected Output Format

``` text
========== STUDENT PROFILE ==========

First Name: Rakesh
Last Name: Kumar
Age: 25
Email: rakesh@example.com
Mobile: 9876543210
Course: JavaScript Backend Development
Enrolled: true

Subject Marks:
JavaScript: 85
Node.js: 90
Database: 80
HTML: 75
CSS: 70

Total Marks: 400
Percentage: 80%

=====================================
```

Use appropriate variables and data types. For marks, use an array if you
can.

**Note:** The values above are sample data. Write the program yourself.

------------------------------------------------------------------------

# Part 14: Day 1 Knowledge Test

Check whether you understood today's concepts.

## Day 1 Quiz

**Q1. Which keyword allows reassignment but does not allow redeclaration
in the same scope?**

-   A. `var`
-   B. `let`
-   C. `const`
-   D. All three

**Q2. What is the output of `typeof null`?**

-   A. `null`
-   B. `undefined`
-   C. `object`
-   D. `boolean`

**Q3. Which data type is `123n`?**

-   A. number
-   B. string
-   C. bigint
-   D. symbol

**Q4. What happens when a `const` object property is changed?**

-   A. Always an error
-   B. The property can be changed
-   C. The variable becomes `let`
-   D. The object is deleted

**Q5. Which of these is not a primitive data type?**

-   A. Boolean
-   B. String
-   C. Object
-   D. Symbol

**Q6. What is the default value of a declared but uninitialized `let`
variable?**

-   A. `null`
-   B. `0`
-   C. `undefined`
-   D. `false`

**Q7. What is the output?**

``` js
let a = 10;
let b = a;
b = 20;
console.log(a);
```

-   A. `10`
-   B. `20`
-   C. `undefined`
-   D. Error

**Q8. Which keyword is block-scoped?**

-   A. `var` only
-   B. `let` and `const`
-   C. All three
-   D. None

------------------------------------------------------------------------

# Part 15: Day 1 Completion Checklist

Before moving to Day 2, make sure you can explain these without looking
at your notes.

-   [ ] I understand what JavaScript is.
-   [ ] I understand variables and their purpose.
-   [ ] I can explain declaration, initialization, and reassignment.
-   [ ] I understand the difference between `var`, `let`, and `const`.
-   [ ] I understand global, function, and block scope.
-   [ ] I understand all seven primitive data types.
-   [ ] I understand objects, arrays, and functions.
-   [ ] I can explain primitive vs. reference assignment.
-   [ ] I understand the `typeof` operator and its quirks.
-   [ ] I completed the coding exercises.
-   [ ] I completed the Student Profile assignment.
-   [ ] I attempted the Day 1 knowledge test.

------------------------------------------------------------------------

# Additional 90-Day Requirements

These are ongoing requirements for the backend-development journey,
alongside the Day 1 lesson.

## Git and GitHub -- Start on Day 1

-   Create one Git repository for the complete 90-day journey.
-   Track your daily work with regular commits.
-   Write meaningful commit messages.
-   Push your work to GitHub regularly.

Suggested initial project structure:

``` text
javascript-backend-90-days/
│
├── day-01/
│   ├── notes.md
│   ├── variables.js
│   ├── data-types.js
│   ├── exercises.js
│   ├── student-profile.js
│   └── dsa.js
│
├── README.md
└── .gitignore
```

Add new day folders as you progress; you do not need to create all 90
folders immediately.

Useful first Git commands:

``` bash
git init
git status
git add .
git commit -m "Complete Day 1 JavaScript fundamentals"
```

After creating a GitHub repository and connecting its remote, push your
commits to GitHub.

## DSA -- Compulsory Daily Practice

Solve at least **2 DSA problems every day**. For Day 1, start with:

1.  Given a positive integer `n`, return `true` if it is even; otherwise
    return `false`.
2.  Given a number, determine whether it is positive, negative, or zero.

Write your solutions in `day-01/dsa.js`. Focus on understanding the
logic, not just copying a solution.

## Backend-Focused Learning Priorities

-   Keep DOM manipulation low priority because the main goal is backend
    development.
-   Build strong asynchronous JavaScript knowledge in later lessons:
    callbacks, promises, `async`/`await`, Promise combinators, event
    loop, microtasks, and macrotasks.
-   Cover the Node.js event loop, buffers, and streams during the
    Node.js phase.
-   Continue toward practical backend skills: Node.js, Express,
    databases, authentication, testing, deployment, and portfolio
    projects.

------------------------------------------------------------------------

## What Comes Next?

**Day 2 -- JavaScript Operators**

Topics:

-   Arithmetic operators.
-   Assignment operators.
-   Comparison operators.
-   Logical operators.
-   Type conversion and type coercion.
-   Truthy and falsy values.
-   Operator precedence.
-   Coding exercises and interview questions.

**Your first task:** Start by solving Exercises 1--5 and running them in
VS Code with Node.js.

Send your code or answers for review. The goal is to understand the
concepts, identify mistakes, and correct them before moving to Day 2.

**Remember: Don't just read JavaScript. Write JavaScript every day.**
