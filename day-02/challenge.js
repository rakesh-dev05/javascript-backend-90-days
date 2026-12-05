const massMark = 78;
const massJohn = 92;
const heightMark = 1.69;
const heightJohn = 1.95;

const BMIMark = massMark / (heightMark * heightMark);
const BMIJohn = massJohn / (heightJohn * heightJohn);

console.log('Mark BMI', BMIMark, 'John BMI', BMIJohn);

const markHigherBMI = massMark > massJohn;
console.log('Is Mark has Higher BMI than John = ', markHigherBMI);