// =====================================================
// DAY 2 - DAILY DSA PRACTICE
// Requirement: solve at least 2 DSA problems each day.
// Run: node dsa.js
// =====================================================

// Problem 1 - Largest of Three Numbers
// Given three numbers, determine the largest.
// Example: a = 10, b = 25, c = 15 => 25
{
    const a = 10;
    const b = 25;
    const c = 15;

    if ((a > b) && (a > c)) {
        console.log(a);
    } else if ((b > a) && (b > c)) {
        console.log(b);
    } else {
        console.log(c)

    }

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

    // TODO: Use if / else if / else to classify n.
}
