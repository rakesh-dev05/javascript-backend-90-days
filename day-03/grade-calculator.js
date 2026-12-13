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

const studentName = "Rakesh";
const marks = 0;

if (marks >= 90 && marks <= 100) {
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

} else if (marks <= 39 && marks > 0) {
    console.log("========== STUDENT RESULT ==========")
    console.log(`
        Student Name: ${studentName}
        Marks: ${marks}
        Grade: F
        Result: Fail`);
} else {
    console.log("Invalid marks:", marks)
}

// Add your validation and conditional logic below.
