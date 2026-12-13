// ================================================
// DAY 3 – JAVASCRIPT CONDITIONAL STATEMENTS
// ================================================
//
// Write your own solutions below each question.
// Keep your expected output in comments before running
// prediction questions.
//
// LEVEL 1 – BEGINNER
//
// Exercise 1 – Positive, Negative, or Zero
// Given a number, print whether it is positive, negative, or zero.
let number = 5; // Example input

if (number > 0) {
    console.log("The number is positive.");
} else if (number < 0) {
    console.log("The number is negative.");
} else {
    console.log("The number is zero.");
}

// Exercise 2 – Even or Odd
// Use % and if...else to classify a number.
let checkNum = 5; // Example input 

if (checkNum % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

// Exercise 3 – Age Eligibility
// Check whether a person is at least 18 years old.
let age = 19;
let yearsLeft = age - 18;

if (age >= 18) {
    console.log("You are Eligible");
} else {
    console.log("You are not Eligible, Wait for another:", yearsLeft);
}

// Exercise 4 – Greater of Two Numbers
// Print the larger number. Also handle equal values.
let num1 = 10;
let num2 = 20;

if (num1 > num2) {
    console.log(`${num1} is Greater than ${num2}`);
} else if (num2 > num1) {
    console.log(`${num2} is Greater than ${num1}`);
} else {
    console.log("Both numbers are Equal");
}

// LEVEL 2 – INTERMEDIATE
//
// Exercise 5 – Largest of Three Numbers
// Find the largest of three numbers. Handle equal values.
const number1 = 20;
const number2 = 30;
const number3 = 40;

if (number1 >= number2 && number1 >= number3) {
    console.log(number1, "is Greater");
} else if (number2 >= number1 && number2 >= number3) {
    console.log(number2, "is Greater");
} else if (number3 >= number1 && number3 >= number2) {
    console.log(number3, "is Greater");
} else {
    console.log("All Values are equal");
}

// Exercise 6 – Grade Calculator
// 90–100: A, 80–89: B, 70–79: C, 60–69: D, below 60: F.
// Reject values below 0 or above 100.
let marks = 101;

if (marks >= 90 && marks <= 100) {
    console.log("Grade A");
} else if (marks >= 80 && marks <= 89) {
    console.log("Grade B");
} else if (marks >= 70 && marks <= 79) {
    console.log("Grade C");
} else if (marks >= 60 && marks <= 69) {
    console.log("Grade D");
} else if (marks < 60 && marks > 0) {
    console.log("Grade F");
} else {
    console.log("Invalid Value!")
}
// Exercise 7 – Nested Login Checks
// Check username, password, and account status in order.
// Print a message for the first failed check.
const username = "rakesh";
const password = "12345";
const accountStatus = true;

if (username != "") {
    if (password != "") {
        if (accountStatus) {
            console.log("All checks clear");
        } else {
            console.log("Account is inactive");
        }
    } else {
        console.log("Password is missing");
    }
} else {
    console.log("username is missing");
}

// Exercise 8 – Offer Eligibility
// A user qualifies if they are a member OR have a coupon.
// Use logical OR.
let userMember = true;
let userHaveCupon = false;

let checkUser = userMember || userHaveCupon ? "You are Eligible" : "You are not eligible"
console.log(checkUser);

// Exercise 9 – Day of the Week
// Use switch to convert 1–7 into a day name.
// Print a useful message for invalid input.
let day = 1;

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

    case 6:
        console.log("Saturday");
        break;

    case 7:
        console.log("Sunday");
        break;

    default:
        console.log("Enter a valid input");
}

// LEVEL 3 – ADVANCED
//
// Exercise 10 – Simple Calculator Using switch
// Given two numbers and an operator (+, -, *, /), calculate
// the result. Handle division by zero and invalid operators.

console.log(`This a Calculator App:

Choose One Option to perform an Operation
Press 1 for "Addition"
Press 2 for "Substraction"
Press 3 for "Multiplication"
Press 4 for "Divison" `);

let enterNumber1 = 0;
let enterNumber2 = 5;
let result;

const chooseOption = 4;

switch (chooseOption) {
    case 1:
        result = enterNumber1 + enterNumber2;
        console.log(result);
        break;

    case 2:
        result = enterNumber1 - enterNumber2;
        console.log(result);
        break;

    case 3:
        result = enterNumber1 * enterNumber2;
        console.log(result);
        break;

    case 4:
        result = enterNumber1 / enterNumber2;
        console.log(result);
        break;

    default:
        console.log("Choose a Valid Input...");
}


// Exercise 11 – Ternary Classification
// Use a ternary expression to determine even or odd.
// Explain how the expression works in a comment.
const checkOddEven = 15;
console.log(checkOddEven % 2 === 0 ? "Even" : "Odd");

// Exercise 12 – Predict the Output
// Write examples that combine if...else if, logical operators,
// and truthy/falsy values. Predict first, then run.
//
// ================================================

{
    // Exercise 1: TODO
}

{
    // Exercise 2: TODO
}

{
    // Exercise 3: TODO
}

{
    // Exercise 4: TODO
}

{
    // Exercise 5: TODO
}

{
    // Exercise 6: TODO
}

{
    // Exercise 7: TODO
}

{
    // Exercise 8: TODO
}

{
    // Exercise 9: TODO
}

{
    // Exercise 10: TODO
}

{
    // Exercise 11: TODO
}

{
    // Exercise 12: TODO
}
