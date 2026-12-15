// ================================================
// DAY 3 – DAILY DSA PRACTICE
// Solve both problems yourself.
// ================================================

// Problem 1 – Leap Year
//
// Given a year, determine whether it is a leap year.
//
// Rules:
// - Divisible by 400: leap year.
// - Otherwise divisible by 100: not a leap year.
// - Otherwise divisible by 4: leap year.
// - All other years: not a leap year.
//
// Examples:
// 2000 -> Leap year
// 1900 -> Not a leap year
// 2024 -> Leap year
// 2023 -> Not a leap year
//
// TODO: Write your solution in a function and test all four examples.

const leapYear = 1990;

if (leapYear % 400 === 0) {
    console.log(leapYear, "-> Leap year");
} else if (leapYear % 100 === 0) {
    console.log(leapYear, "-> Not a Leap year");
} else if (leapYear % 4 === 0) {
    console.log(leapYear, "-> Leap year");
} else {
    console.log(leapYear, "-> Not a Leap year");

}


function checkLeapYear(year) {
    // Put your existing if/else logic here
    if (year % 400 === 0) {
        console.log(year, "-> Leap year");
    } else if (year % 100 === 0) {
        console.log(year, "-> Not a Leap year");
    } else if (year % 4 === 0) {
        console.log(year, "-> Leap year");
    } else {
        console.log(year, "-> Not a Leap year");

    }
}

// Test all four years
checkLeapYear(2000);
checkLeapYear(1900);
checkLeapYear(2024);
checkLeapYear(2023);


if (year % 400 === 0) {
    // Leap year
} else if (year % 100 === 0) {
    // Not a leap year
} else if (year % 4 === 0) {
    // Leap year
} else {
    // Not a leap year
}


// Problem 2 – Divisible by Both 5 and 11
//
// Given an integer, determine whether it is divisible by both 5 and 11.
//
// Examples:
// 55  -> Divisible by both 5 and 11
// 110 -> Divisible by both 5 and 11
// 25  -> Not divisible by both 5 and 11
//
// Hint: Use %, ===, and &&.
//
// TODO: Write your solution in a function and test all three examples.
const checkNum = 55;

let result = checkNum % 5 === 0 && checkNum % 11 === 0 ? "it is divisible by both 5 and 11" : "it is not  divisible by both 5 and 11"
console.log(result);
