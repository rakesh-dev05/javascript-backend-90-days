//Level 1 – Beginner

// 1. Declare three variables: firstName, lastName and age. Assign appropriate values and print them.
let firstName = "Rakesh";
let lastName = "Kumar";
let age = "25";

console.log(firstName);
console.log(lastName);
console.log(age);

// 2. Declare a variable without assigning any value. Print its value and check its type.
let myName;
console.log(myName);
console.log(typeof myName);

// 3. Create variables containing a string, number and Boolean. Print their values and types.
const checkString = 'abhishek';
const checkNum = 23;
const checkBoolean = true;

console.log(checkString);
console.log(typeof checkString);
console.log(checkNum);
console.log(typeof checkNum);
console.log(checkBoolean);
console.log(typeof checkBoolean);

// 4. Declare a variable using let, initialize it with 100, reassign it to 200 and print the result.
let num = 100;
num = 200;

console.log(num);

// 5. Declare a const variable named PI and assign 3.14159. Print it.
const PI = 3.14159;
console.log(PI);

// 6. Create a variable named price containing 499.99. Check its data type.
let price = 499.99
console.log(typeof price, price);


// Level 2 – Intermediate

// 7. What will be the output?

let a = 10;
let b = a;

b = 50;

console.log(a);
console.log(b);

//8. Find the output:

let name = "Rakesh";

{
    let name = "Rahul";
    console.log(name);
}

console.log(name);

//9. Predict the output:
var x = 10;

{
    var x = 20;
}

console.log(x);

// 10. Find the output and explain why:

console.log(typeof null);
console.log(typeof NaN);
console.log(typeof []);
console.log(typeof {});
console.log(typeof function () { });

// 11. What happens when you execute this code?

const user = {
    name: "Rakesh",
    age: 25
};

user.age = 26;

console.log(user);

// 12. What is the difference between these two statements?
let c = "100";
let d = 100;

// Level 3 – Advanced
let y = 10;

{
    let y = 20;

    {
        let y = 30;
        console.log(y);
    }

    console.log(y);
}

console.log(y);

// 14. Predict the output:
// let a = {
//     value: 10
// };

// let b = a;

// b.value = 50;

// a = {
//     value: 100
// };

// console.log(a.value);
// console.log(b.value);

// 15. Identify all the errors in this code and correct them:
// const userAge;
// let 1name = "Rakesh";

// var city = "Delhi";
// var city = "Mumbai";

// const salary = 30000;
// salary = 40000;

const userAge = 25;
let Name = "Rakesh";

var city = "Delhi";
var city = "Mumbai";

let salary = 30000;
salary = 40000;