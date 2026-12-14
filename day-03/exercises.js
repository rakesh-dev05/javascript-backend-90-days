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
let yearsLeft = 18 - age;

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
} else if (marks < 60 && marks >= 0) {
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

if (username !== "") {
    if (password !== "") {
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
Enter "Addition" for addition
Enter "Subtraction" for subtraction
Enter "Multiplication" for Multiplication
Enter "Division" for Division
`);

let enterNumber1 = 0;
let enterNumber2 = 5;
let result;

const chooseOption = "Division";

switch (chooseOption) {
    case "Addition":
        result = enterNumber1 + enterNumber2;
        console.log(result);
        break;

    case "Subtraction":
        result = enterNumber1 - enterNumber2;
        console.log(result);
        break;

    case "Multiplication":
        result = enterNumber1 * enterNumber2;
        console.log(result);
        break;

    case "Division":
        if (enterNumber2 === 0) {
            console.log("Cannot divide by zero!");
        } else {
            result = enterNumber1 / enterNumber2;
            console.log(result);
        }
        break;

    default:
        console.log("Choose a Valid Input...");
}

// Exercise 11 – Ternary Classification
// Use a ternary expression to determine even or odd.
// Explain how the expression works in a comment.

// The condition (checkOddEven % 2 === 0) checks whether the number is divisible by 2.
// If true, the ternary operator returns "Even".
// If false, it returns "Odd".
const checkOddEven = 15;
console.log(checkOddEven % 2 === 0 ? "Even" : "Odd");


// Exercise 12 – Predict the Output
// Instructions:
// 1. Read each code snippet carefully.
// 2. Write your predicted output in the comment marked "Your prediction".
// 3. Predict before running the code.
// 4. After predicting all 12, run the code and compare your answers.
//
// ================================================

// Question 1 – if...else if
{
    let num = 10;

    if (num > 10) {
        console.log("A");
    } else if (num >= 10) {
        console.log("B");
    } else if (num === 10) {
        console.log("C");
    } else {
        console.log("D");
    }

    // Your prediction: B

    //     Your task:
    // 1. Predict the output without running the code.
    // 2. Explain why that particular branch executes.
    // // 3. Explain why the remaining conditions are not checked.

}

// Question 2 – Logical AND (&&)
{
    let age = 22;
    let hasID = true;

    if (age >= 18 && hasID) {
        console.log("Entry allowed");
    } else {
        console.log("Entry denied");
    }

    // Your prediction: Entry allowed

    // Tell me:
    // 1. What is the output?
    // 2. What does && check?
    // // 3. What happens if either condition is false?
}

// Question 3 – Logical OR (||)
{
    let isMember = false;
    let hasCoupon = true;

    if (isMember || hasCoupon) {
        console.log("Discount applied");
    } else {
        console.log("No discount");
    }

    // Your prediction: Discount applied

    //     Tell me:
    // 1. What is the output?
    // 2. What does || check?
    // 3. Does at least one condition need to be true, or must both be true?

}

// Question 4 – Truthy and False Values
{
    let username = "";

    if (username) {
        console.log("Username provided");
    } else {
        console.log("Username missing");
    }

    // Your prediction: Username missing

    //     Tell me:
    // 1. What is the output?
    // 2. Is an empty string ("") truthy or falsy?
    // 3. Why does JavaScript execute the else block?

    // The variable contains an empty string. 
    // JavaScript converts the empty string into a Boolean value for the condition: 
    // Because the condition is false, JavaScript skips the if block and executes else.
    // Everything else is truthy, including "0", "false", [], and {}.

}

// Question 5 – Ternary Operator
{
    let temperature = 30;
    let result = temperature > 25 ? "Hot" : "Pleasant";

    console.log(result);

    // Your prediction: Hot

    // Tell me:
    // 1. What is the output?
    // 2. Is the condition temperature > 25 true or false?
    // 3. Explain how the ternary operator works.

    // the ternary operator is a shorter way to write a simple if...else statement.
    // - If the condition is true, "Hot" is selected.
    // - If the condition is false, "Cold" is selected.
}

// Question 6 – Nested Conditions
{
    let score = 85;
    let attendance = 75;

    if (score >= 50) {
        if (attendance >= 75) {
            console.log("Passed");
        } else {
            console.log("Low attendance");
        }
    } else {
        console.log("Failed");
    }

    // Your prediction: Passed

    //   Tell me:
    // 1. What is the output?
    // 2. Which if condition executes first?
    // 3. Why does JavaScript execute the final console.log that it chooses?
}

// Question 7 – switch and break
{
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
        case 4:
            console.log("Thursday");
            break;
        default:
            console.log("Invalid day");
    }

    // Your prediction: Wednesday  Thursday

    // Tell me:
    // 1. What is the exact output?
    // 2. Why might more than one message be printed?
    // 3. What is the purpose of break in a switch statement?

    // break: Exits the switch statement OR It exits the current switch statement.
    // default:	Runs when no case matches
    // case: Defines a value to compare against
}

// Question 8 – Comparison Operators
{
    let value = "10";

    if (value == 10) {
        console.log("Loose equality");
    }

    if (value === 10) {
        console.log("Strict equality");
    } else {
        console.log("Different type");
    }

    // Your prediction: Loose equality ,, Different type

    //     Tell me:
    // 1. What is the exact output?
    // 2. Why does == behave differently from ===?
    // 3. Which equality operator is generally recommended in JavaScript, and why?
}

// Question 9 – Type Coercion in Conditions
{
    let count = "5";

    if (count > 3) {
        console.log("Greater");
    } else {
        console.log("Not greater");
    }

    // Your prediction: Greater

    // Tell me:
    // 1. What is the output?
    // 2. What happens to "5" during the comparison?
    // 3. What is the data type of count before the comparison?

    // Remember: Type coercion during comparison does not change the original variable's data type.
}

// Question 10 – Operator Precedence
{
    let a = 5;
    let b = 10;
    let c = 15;

    if (a < b && b < c || c === 10) {
        console.log("Condition is true");
    } else {
        console.log("Condition is false");
    }

    // Your prediction: Condition is true

    //     Tell me:
    // 1. What is the exact output?
    // 2. Which operator gets evaluated first: && or ||?
    // 3. Explain the complete evaluation step by step.
    // Hint: && has higher precedence than ||.
}

// Question 11 – Mixed Logical Conditions
{
    let age = 17;
    let hasPermission = true;
    let isBlocked = false;

    if ((age >= 18 || hasPermission) && !isBlocked) {
        console.log("Access granted");
    } else {
        console.log("Access denied");
    }

    // Your prediction: Access granted

    //     Tell me:
    // 1. What is the exact output?
    // 2. What does !isBlocked evaluate to?
    // 3. Explain how JavaScript evaluates the complete condition.
}

// Question 12 – Advanced: Multiple Conditions and Ternary
{
    let marks = 82;
    let attendance = 68;
    let hasMedicalCertificate = true;

    let result = marks >= 80 && (attendance >= 75 || hasMedicalCertificate)
        ? "Eligible"
        : "Not eligible";

    console.log(result);

    //     // Your prediction:  Eligible
    //     Tell me:
    // 1. What is the exact output?
    // 2. What is the result of attendance >= 75 || hasMedicalCertificate?
    // 3. Why does the ternary operator select that particular result?
}

// ================================================
