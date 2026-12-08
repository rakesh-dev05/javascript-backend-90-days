// Day 3 – switch statement

console.log("===== 1. DAY OF THE WEEK =====");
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
            console.log("Invalid day");
    }
}

console.log("\n===== 2. DEFAULT CASE =====");
{
    let day = 8;
    switch (day) {
        case 1:
            console.log("Monday");
            break;
        case 2:
            console.log("Tuesday");
            break;
        default:
            console.log("Invalid day");
    }
}

console.log("\n===== 3. STRICT CASE MATCHING =====");
{
    let value = "2";
    switch (value) {
        case 2:
            console.log("Number two");
            break;
        case "2":
            console.log("String two");
            break;
        default:
            console.log("No match");
    }
}

console.log("\n===== 4. FALL-THROUGH: DEMONSTRATION =====");
{
    let day = 2;
    switch (day) {
        case 1:
            console.log("Monday");
        case 2:
            console.log("Tuesday");
        case 3:
            console.log("Wednesday");
            break;
        default:
            console.log("Invalid day");
    }
}
