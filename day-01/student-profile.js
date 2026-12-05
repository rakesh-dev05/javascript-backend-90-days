// Part 13: Day 1 Practical Assignment
// Must complete
// Build a small Student Profile Program using JavaScript.

// Your program should:
// 1. Store student first name and last name.
// 2. Store student age.
// 3. Store student email.
// 4. Store student mobile number.
// 5. Store student course name.
// 6. Store student enrollment status using Boolean.
// 7. Store student marks in five subjects.
// 8. Store the total marks.
// 9. Store the percentage.
// 10. Print all student information with appropriate data types.
// Expected output format

// ========== STUDENT PROFILE ==========

// First Name: Rakesh
// Last Name: Kumar
// Age: 25
// Email: rakesh@example.com
// Mobile: 9876543210
// Course: JavaScript Backend Development
// Enrolled: true

// Subject Marks:
// JavaScript: 85
// Node.js: 90
// Database: 80
// HTML: 75
// CSS: 70

// Total Marks: 400
// Percentage: 80%

// =====================================

const firstName = "Rakesh";
const lastName = "Kumar";
const age = 25;
const email = 'rakesh@example.com';
const mobile = 9876543210;
const course = 'JavaScript Backend Development'
const enrolled = true;

const javaScript = 85;
const nodeJs = 90;
const database = 80;
const html = 75;
const css = 70;

const totalMarks = javaScript + nodeJs + database + html + css;
const percentage = (javaScript + nodeJs + database + html + css) / 5

console.log(`
    ========== STUDENT PROFILE ==========

    First Name:${firstName}
    Last Name: ${lastName}
    Age: ${age}
    Email: ${email}
    Mobile: ${mobile}
    Course: ${course}
    Enrolled: ${enrolled}

    Subject Marks: 
    JavaScript: ${javaScript}
    Node.js: ${nodeJs}
    Database: ${database}
    HTML: ${html}
    CSS: ${html}

    Total Marks: ${totalMarks} 
    Perctange: ${percentage}%

    ===================================== `);
