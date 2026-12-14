// Day 3 Practical Assignment – Student Grade Calculator
//
// Requirements:
// 1. Store the student's name.
// 2. Store marks from 0 to 100.
// 3. Validate marks.
// 4. Invalid marks: below 0 or above 100.
// 5. Grade ranges:
//    90–100: A
//    80–89: B
//    70–79: C
//    60–69: D
//    40–59: E
//    0–39: F
// 6. 40 or more is Pass; below 40 is Fail.
// 7. Print name, marks, grade, and result.
//
// TODO: Implement the program yourself.
// Suggested starting values:

// Add your validation and conditional logic below.

//test case
// const marks = 0
// const marks = -10;
// const marks = 101;
// const marks = NaN;
// const marks = "85";


const studentName = "Rakesh";
const marks = 0;



if (typeof marks !== "number" || !Number.isFinite(marks) || marks < 0 || marks > 100) {
    console.log("Invalid marks:", marks); // else block updated here 
} else if (marks >= 90 && marks <= 100) {
    console.log("========== STUDENT RESULT ==========")
    console.log(`
        Student Name: ${studentName}
        Marks: ${marks}
        Grade: A
        Result: Pass`);
} else if (marks >= 80 && marks <= 89) {
    console.log("========== STUDENT RESULT ==========")
    console.log(`
        Student Name: ${studentName}
        Marks: ${marks}
        Grade: B
        Result: Pass`);

} else if (marks >= 70 && marks <= 79) {
    console.log("========== STUDENT RESULT ==========")
    console.log(`
        Student Name: ${studentName}
        Marks: ${marks}
        Grade: C
        Result: Pass`);

} else if (marks >= 60 && marks <= 69) {
    console.log("========== STUDENT RESULT ==========")
    console.log(`
        Student Name: ${studentName}
        Marks: ${marks}
        Grade: D
        Result: Pass`);

} else if (marks >= 40 && marks <= 59) {
    console.log("========== STUDENT RESULT ==========")
    console.log(`
        Student Name: ${studentName}
        Marks: ${marks}
        Grade: E
        Result: Pass`);

} else if (marks >= 0 && marks <= 39) {
    console.log("========== STUDENT RESULT ==========")
    console.log(`
        Student Name: ${studentName}
        Marks: ${marks}
        Grade: F
        Result: Fail`);
}
// else { // old else part 
//  console.log("Invalid marks:", marks)
// }  



//Another version  // variable define above is same 
// Step 1: Validate marks 
if (
    typeof marks !== "number" ||
    !Number.isFinite(marks) ||
    marks < 0 ||
    marks > 100
) {
    console.log("Invalid marks:", marks);
} else {

    // Step 2: Calculate grade
    let grade;
    let result;

    if (marks >= 90) {
        grade = "A";
        result = "Pass";
    } else if (marks >= 80) {
        grade = "B";
        result = "Pass";
    } else if (marks >= 70) {
        grade = "C";
        result = "Pass";
    } else if (marks >= 60) {
        grade = "D";
        result = "Pass";
    } else if (marks >= 40) {
        grade = "E";
        result = "Pass";
    } else {
        grade = "F";
        result = "Fail";
    }

    // Step 3: Display result
    console.log("========== STUDENT RESULT ==========");
    console.log(`
        Student Name: ${studentName}
        Marks: ${marks}
        Grade: ${grade}
        Result: ${result}
    `);
}


//Another version 3
// Step 1: Validate marks


const studentName = "Rakesh";
const marks = 0;

let result;
let grade;

// Step 1: Validate marks
if (
    typeof marks !== "number" ||
    !Number.isFinite(marks) ||
    marks < 0 ||
    marks > 100
) {
    console.log("Invalid marks:", marks);
} else {

    // Step 2: Calculate grade
    if (marks >= 90) {
        grade = "A";
        result = "Pass";

    } else if (marks >= 80) {
        grade = "B";
        result = "Pass";

    } else if (marks >= 70) {
        grade = "C";
        result = "Pass";

    } else if (marks >= 60) {
        grade = "D";
        result = "Pass";

    } else if (marks >= 40) {
        grade = "E";
        result = "Pass";

    } else {
        grade = "F";
        result = "Fail";
    }

    // Step 3: Display result
    console.log("========== STUDENT RESULT ==========");
    console.log(`
        Student Name: ${studentName}
        Marks: ${marks}
        Grade: ${grade}
        Result: ${result}
    `);
}




