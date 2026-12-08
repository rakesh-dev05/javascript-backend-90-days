// Day 3 – Ternary operator

console.log("===== 1. AGE ELIGIBILITY =====");
{
    let age = 20;
    let message = age >= 18 ? "Eligible" : "Not eligible";
    console.log(message);
}

console.log("\n===== 2. CONDITION IS FALSE =====");
{
    let age = 16;
    let message = age >= 18 ? "Eligible" : "Not eligible";
    console.log(message);
}

console.log("\n===== 3. EVEN OR ODD =====");
{
    let num = 7;
    let result = num % 2 === 0 ? "Even" : "Odd";
    console.log(result);
}

console.log("\n===== 4. TERNARY DIRECTLY IN CONSOLE.LOG =====");
{
    let isLoggedIn = true;
    console.log(isLoggedIn ? "Welcome" : "Please log in");
}
