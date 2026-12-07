// =====================================================
// DAY 2 - CODING EXERCISES
// Write your own solutions in the sections below.
// Do not copy solutions from the topic files.
// Run: node exercises.js
// =====================================================

// LEVEL 1 - BEGINNER

// Exercise 1 - Arithmetic Operations
// Declare num1 = 10 and num2 = 20.
// Print addition, subtraction, multiplication, division,
// modulus and exponentiation.
{
    let num1 = 10;
    let num2 = 20;

    console.log("--- Arithmetic operators ---");
    console.log("Additon:", num1 + num2);
    console.log("Subtraction:", num1 - num2);
    console.log("Multiplication:", num1 * num2);
    console.log("Division:", num1 / num2);
    console.log("Modulus:", num1 % num2);
    console.log("Exponentiation:", num1 ** 2);
}

// Exercise 2 - Increment and Decrement
// Predict the output first, write your prediction in a comment,
// then run this code and check your answer.
{
    let aa = 10;

    console.log(aa++); // 10
    console.log(++aa); // 12
    console.log(aa--); // 12
    console.log(--aa); // 10
    console.log(aa); // 10
}

// Exercise 3 - Comparison Operators
// Declare a = 15 and b = 20.
// Print the results of >, <, >=, <=, ==, ===, != and !==.
{
    let a = 15;
    let b = 20;

    console.log("--- Comparison Operators ---");
    console.log(a < b); // less than
    console.log(a > b); // greater than
    console.log(a >= b); // greater than equal
    console.log(a <= b); // less than equal
    console.log(a == b); // loose equality
    console.log(a === b); // strict equality
    console.log(a != b); // loose not equal // == allows type conversion when necessary, but it does not mean two different numbers are equal.

    console.log(a !== b); // strict not equal too

    console.log("--- ---");

}

// Exercise 4 - Even or Odd
// Store a number and use % to determine whether it is even or odd.
{
    let checknum = 20;
    if (checknum % 2 === 0) {
        console.log("EVEN Number:", checknum);
    } else {
        console.log("ODD Number:", checknum);
    }
}

// Exercise 5 - Type Conversion
// Convert "100", "25.5", true and false into Numbers.
// Print each converted value and its type.
{
    console.log("------ Type Conversion ------");
    // const typeConversion = "100" 
    console.log(Number("100"), typeof Number("100"));
    console.log(Number("25.5"), typeof Number("25.5"));
    console.log(Number(true), typeof Number(true));
    console.log(Number(false), typeof Number(false));
}

// LEVEL 2 - INTERMEDIATE

// Exercise 6 - Predict the Output
// Write your predictions in comments before running these expressions.
{
    console.log("10" + 20); // 1020
    console.log("10" - 5); // 5
    console.log("10" * 2); // 20
    console.log(10 + "20" + 30); //  102030
    console.log(10 + 20 + "30"); // 3030
}

// Exercise 7 - Logical Operators
// Predict and explain the output of each expression.
{
    console.log(true && false); // false
    console.log(true || false); // true
    console.log(!true); // false

    console.log(10 && 20); // 20
    console.log(0 && 20); // 0
    console.log(10 || 20); // 10
    console.log(0 || 20); // 20
}

// Exercise 8 - Truthy and Falsy
// Use Boolean() to check each value.
{
    // TODO: Check 0, 1, "", "Hello", "0", "false", null,
    // undefined, [], {}, and NaN.

    console.log(Boolean(0)); // false
    console.log(Boolean(1)); // true
    console.log(Boolean("")); // fasle
    console.log(Boolean("Hello")); // true
    console.log(Boolean("0")); // true
    console.log(Boolean("false")); // true 
    console.log(Boolean(null)); // false

    console.log(Boolean(undefined)); // false
    console.log(Boolean([])); // true
    console.log(Boolean({})); // true
    console.log(Boolean(NaN)); // false
}

// LEVEL 3 - ADVANCED

// Exercise 9 - Age Eligibility
// Check whether a person is eligible to register.
// The minimum age is 18.
{
    // TODO: Store an age, compare it with 18, and print the result.

    let age = 8;
    if (age >= 18) {
        console.log("You is eligible to register");
    } else {
        console.log("You are Not eligible: Minimum age is required 18");
    }
}

// Exercise 10 - Login Validation
// Use these values and check all three conditions:
// username is not empty, password is not empty, account is active.
{
    const username = "rakesh";
    const password = "12345";
    const isAccountActive = true;

    // TODO: Combine the conditions using a logical operator.
    if (username && password && isAccountActive) {
        console.log("Welcome", username, ":D");
    } else {
        console.log("Check your or  Username or Password!")
    }
}

// Updated Version:
if (
    username !== "" &&
    password !== "" &&
    isAccountActive === true
) {
    console.log("Welcome", username);
} else {
    console.log("Login failed");
}






// Exercise 11 - Predict the Output
// First predict result, a and b. Then run the code to verify.
{
    let a = 5;
    let b = 10;

    let result = a++ + ++b + a + b;

    console.log(result); // 33
    console.log(a); // 6
    console.log(b); // 11
}

// Exercise 12 - Operator Precedence
// Predict each output before running the expressions.
{
    console.log(10 + 5 * 2); // 20
    console.log((10 + 5) * 2); // 30
    console.log(20 / 5 + 3 * 2); // 10
    console.log(10 > 5 && 5 < 3); // false
    console.log(10 + 5 > 10 && 20 - 5 === 15); // true
}
