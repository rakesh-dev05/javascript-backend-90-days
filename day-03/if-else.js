// Day 3 – if, if...else, else if, nested if, and logical conditions

console.log("===== 1. IF: CONDITION IS TRUE =====");
{
    let age = 20;
    if (age >= 18) {
        console.log("You are eligible.");
    }
}

console.log("\n===== 2. IF: CONDITION IS FALSE =====");
{
    let age = 15;
    if (age >= 18) {
        console.log("You are eligible.");
    }
    console.log("Program completed.");
}

console.log("\n===== 3. IF...ELSE: EVEN OR ODD =====");
{
    let num = 7;
    if (num % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
}

console.log("\n===== 4. ELSE IF: POSITIVE, NEGATIVE, OR ZERO =====");
{
    let num = -5;
    if (num > 0) {
        console.log("Positive");
    } else if (num < 0) {
        console.log("Negative");
    } else {
        console.log("Zero");
    }
}

console.log("\n===== 5. GRADING EXAMPLE =====");
{
    let marks = 85;
    if (marks >= 90) {
        console.log("Grade A");
    } else if (marks >= 80) {
        console.log("Grade B");
    } else if (marks >= 70) {
        console.log("Grade C");
    } else if (marks >= 60) {
        console.log("Grade D");
    } else {
        console.log("Grade F");
    }
}

console.log("\n===== 6. NESTED IF: LOGIN-STYLE CHECK =====");
{
    let username = "rakesh";
    let password = "12345";
    let isAccountActive = true;

    if (username !== "") {
        if (password !== "") {
            if (isAccountActive) {
                console.log("All checks passed.");
            } else {
                console.log("Account is inactive.");
            }
        } else {
            console.log("Password is missing.");
        }
    } else {
        console.log("Username is missing.");
    }
}

console.log("\n===== 7. LOGICAL AND (&&) =====");
{
    let age = 22;
    let hasIdentityCard = true;
    if (age >= 18 && hasIdentityCard) {
        console.log("Entry allowed.");
    } else {
        console.log("Entry denied.");
    }
}

console.log("\n===== 8. LOGICAL OR (||) =====");
{
    let isMember = false;
    let hasCoupon = true;
    if (isMember || hasCoupon) {
        console.log("Offer applied.");
    } else {
        console.log("No offer available.");
    }
}

console.log("\n===== 9. LOGICAL NOT (!) =====");
{
    let isBlocked = false;
    if (!isBlocked) {
        console.log("Account can continue.");
    } else {
        console.log("Account is blocked.");
    }
}
