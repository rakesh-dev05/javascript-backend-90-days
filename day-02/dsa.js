// =====================================================
// DAY 2 - DAILY DSA PRACTICE
// Requirement: solve at least 2 DSA problems each day.
// Run: node dsa.js
// =====================================================

// Problem 1 - Largest of Three Numbers
// Given three numbers, determine the largest.
// Example: a = 10, b = 25, c = 15 => 25
{
    // Test case 1
    const a = 10;
    const b = 25;
    const c = 15;

    // Test Case 2
    // a = 50; b = 50; c = 50;

    if ((a > b) && (a > c)) {
        console.log(a);
    } else if ((b > a) && (b > c)) {
        console.log(b);
    } else {
        console.log(c)

    }

    // Updated Version 
    if (a >= b && a >= c) {
        console.log(a);
    } else if (b >= a && b >= c) {
        console.log(b);
    } else {
        console.log(c);
    }

    //   Complexity analysis:
    // - Time Complexity: O(1) – constant number of comparisons.
    // - Space Complexity: O(1) – constant extra space.

    // TODO: Use comparisons and if / else if / else.
    // Print the largest number.
}

// Problem 2 - Positive, Negative or Zero
// Given a number, print "Positive", "Negative" or "Zero".
// Example: n = -5 => "Negative"
{
    const n = -5;
    if (n > 0) {
        console.log("Positive Number");
    } else if (n < 0) {
        console.log("Negative Number");
    } else {
        console.log("Zero");
    }

    //   Complexity analysis:
    // - Time Complexity: O(1) 
    // - Space Complexity: O(1)

    // TODO: Use if / else if / else to classify n.
}
