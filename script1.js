// console.log("External Javascript")
// // var,let,const
// let name="Aryan"
// console.log(name)
// {
//     var name='Aryan'
//     var city='Agra'
//     console.log(city)
// }
//     console.log(name)
// Javascript fundamentals

// let username
// console.log(username)
// console.log("Javascript downloaded successfully!!! Finally cryinggg 😭")
// const userInput=prompt("Enter marks:")
// const marks= Number(userInput)
// let grade;
// if(marks>=90 && marks<=100){
//     grade="A+";
// }
// else if(marks>=80){
//     grade="B+";
// }
// else if(marks>=70){
//     grade="B";
// }
// else if(marks>=60){
//     grade="C";
// }
// else if(marks>=50){
//     grade="D";
// }
// else if(marks>=30){
//     grade="F";
// }
// else{
//     grade="invalid";
// }
// alert("marks:"+marks+",grade:"+grade);
// console.log("marks:"+marks+",grade:"+grade");

// let i =1;
// while(i<=5){
//     console.log(i);
//     i++;
// }

// SUM OF EVEN ODD
// Case 1:
// function sumEvenAndOdd(arr) {
//   let evenSum = 0;
//   let oddSum = 0;

//   arr.forEach((num) => {
//     if (num % 2 === 0) {
//       evenSum += num; // Add to even sum
//     } else {
//       oddSum += num;  // Add to odd sum
//     }
//   });

//   return { evenSum, oddSum };
// }

// // Example usage:
// const numbers = [1, 2, 3, 4, 5, 6];
// const result = sumEvenAndOdd(numbers);

// console.log("Sum of Even Numbers:", result.evenSum); // 12 (2 + 4 + 6)
// console.log("Sum of Odd Numbers:", result.oddSum);   // 9  (1 + 3 + 5)

// Case 2:
// let numbers =[1,2,3,4,5,6];
// let evenSum = 0;
// let oddSum = 0;

// for (let num of numbers) {
//   if (num % 2 === 0) {
//     evenSum += num; 
//   } else {
//     oddSum += num;  
//   }
// }

// console.log("Even Total:", evenSum); // Output: 12
// console.log("Odd Total:", oddSum);   // Output: 9


// Function to check if a number is prime
// Case 2:
// function isPrime(num) {
//     if (num <= 1) return false; // 1 and below are not prime numbers
    
//     // Check divisors up to the square root of the number for efficiency
//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             return false; // Found a divisor, so it's not prime
//         }
//     }
//     return true; // No divisors found, it is prime
// }

// // Function to print prime numbers up to a maximum limit
// function printPrimes(limit) {
//     for (let i = 1; i <= limit; i++) {
//         if (isPrime(i)) {
//             console.log(i);
//         }
//     }
// }
// Case 2:
// // Execute the function to print primes up to 100
// printPrimes(100);

// Loop through every number from 2 up to 50
// for (let num = 2; num <= 50; num++) {
//     let isPrime = true;

//     // Check if any number between 2 and 'num - 1' divides it perfectly
//     for (let i = 2; i < num; i++) {
//         if (num % i === 0) {
//             isPrime = false; // Found a factor, so it is not prime
//             break;           // Exit the inner loop early
//         }
//     }

//     // If no factors were found, print the number
//     if (isPrime) {
//         console.log(num);
//     }
// }




// DO WHILE
// let i =1
// do{
//       console.log(i);
//       i++;
// } while (i<=5)

// export function greet(a,b) {
//     console.log('Welcome to javascript');
// }
// greet(3,4)

// make a calculater on javascript 
// function add(a, b) {
//     return a + b;
// }

// function subtract(a, b) {
//     return a - b;
// }

// function multiply(a, b) {
//     return a * b;
// }

// function divide(a, b) {
//     return a / b;
// }
// function calculator(a, b, operator) {
//     if (operator === "+") {
//         return add(a, b);
//     } else if (operator === "-") {
//         return subtract(a, b);
//     } else if (operator === "*") {
//         return multiply(a, b);
//     } else if (operator === "/") {
//         return divide(a, b);
//     } else {
//         return "Invalid operator";
//     }
// }
// console.log(calculator(10, 5, "+"));
// console.log(calculator(10, 5, "-"));
// console.log(calculator(10, 5, "*"));
// console.log(calculator(10, 5, "/"));

// const numbers=[10,20,30,40,50];
// // filter of the value gives a new array
// const all = numbers.filter(n=>n>25);
// console.log(all)
// const first = numbers.find(n=>n>25);
// console.log(first)

// reduce
// const numbers=[10,20,30,40];
// const total = numbers.reduce(acc,current)=>{
//     reduceacc+current;
// }, 0
// }

// const student = [{
//     name:"Aryan",
//     age:"19",
//     course:"Javascript"
// }];


// const student={
//     name:"Aryan",
//     "home-city": "Noida",
//     course: Javascript
// };
// console.log(student.name);
// console.log(student["home-city"]);
// const key="course";
// console.log(student[key]);

// const user={
//     name:"Aryan",
//     age: 25
// };
// user.city="Delhi";
// user.age=26;
// delete user.city;
// console.log(user);


// const user= new Object();-{}
// user.name="Aman";
// user.age=25;
// console.log(user)


// function User(name){
//     this.name=name;
// }
// const u1=new user("Aryan");
// console.log(ul)

// class User{
//     constructor(name){
//     this.name=name;
//     } 
// }
// const user1= new user("Aryan");
// console.log(user1.name)

// class User{
//     constructor(name,age=0){
//     this.name=name;
//     this.age=age;
//     } 
// }
// const user1= new user("Aryan",19);
// console.log(user1)

// class student{
//     constructor(name,course){
//         this.name=name;
//         this.course=course;
//     } 
//     display(){
//         this.console.log(
//             this.name+"learns+this.course"
//         );
//     }
// }
// const s1= new Student("Aryan","JS");
// s1.display();


// const first=[10,20];
// const second=[30,40];
// const combined


// function total(...numbers){
//     let sum=0;
//     for(const number of numbers){
//         sum+=number
//     }
//     return sum;
// }
// console.log(total(10,20,30));

// let number = 2;
// switch( number){
//     case 1:
//         console.log("Number is 1");
//         break;
//     case 2 :
//         console.log("Number is 2");
//         break;
//     case 3 :
//         console.log("Number is 3");
//         break;
//     default:
//         console.log("Number is not 1,2 or 3");
//         break;
}
// const marks= prompt("Enter Something")
// if (marks>=90)
// {console.log("Grade A");}
// else if (marks>=80)
// {console.log("Grade B");}
// else if (marks>=70)
// {console.log("Grade C");}

// let num1 = Number(prompt("Enter the num1"))
// let num2 =  Number(prompt("Enter the num2"))

// let operator = "-"
// switch (operator){
//     case "-":
//     console.log(num1-num2);
//     case "*":
//         console.log(num1*num2);
//     case "+":
//         console.log(num1+num2);


// }

// for (let i = 1; i <=5; i++){
//     console.log(i);
// }
// let sum = 0;
// for (let i =1; i <=5; i++){
//     sum = sum + i
// }
// sum = 0
// for (let i= 1; i<=10 ; i++){
//     if ( i%2 ==0) {
//         console.log(i)
//         sum += i
//     }

// }
// console.log("Total Sum",sum);
// let i = 1;
// while (i<= 5) {
//     console.log(i);
//     i = i+3
// }
// let n = parselent(prompt("enter the number"))
// let c =0;
// let even = 0;
// let odd =0;
// while(i<=n);
// if (i%2==0);
// even += i;


let i = 1;
do{
    console.log(i);
    i++;
}
    while(i <=5);


for(let i = 1; i <= 5; i++){
    if (i === 3){
        continue;

    }
    console.log(i)

}

for(let i = 1; i <= 5; i++){
    if (i === 3){
        break;

    }
    console.log(i)

}
const firstName = 'Asha';
const lastName = 'Sharma';

const fullName = firstName +''+lastName;
console.log(fullName)