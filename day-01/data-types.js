// let user1 = {
//     name: "Rakesh"
// };

// let user2 = user1;
// console.log(user2.name);

// user2.name = "Rahul";

// console.log(user1.name);
// console.log(user2.name);

let user1 = {
    name: "Rakesh"
};

let user2 = { user1 };

user2.name = "Rahul";

console.log(user1.name);
console.log(user2.name);

console.log(typeof "JavaScript");
console.log(typeof 100);
console.log(typeof 10.5);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof 123n);
console.log(typeof Symbol("id"));
console.log(typeof {});
console.log(typeof []);
console.log(typeof function () { });