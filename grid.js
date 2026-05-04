// Personal variables
const fullName = "Ojei Odubele"; // fixed information
let age = 20; // can change
const city = "Lagos";
const courseName = "Web Development";
const favouriteLanguage = "JavaScript";

// Formatted introduction
console.log(`Hello! My name is ${fullName}. I am ${age} years old and I live in ${city}. 
I am studying ${courseName} and my favourite programming language so far is ${favouriteLanguage}.`);

// Increment age (next birthday)
age++;
console.log("After my birthday, I am now " + age + " years old.");

console.log(testVar); 
// Output: undefined
// Explanation: var is hoisted, meaning the declaration is moved to the top,
// but not the value assignment.

var testVar = "I am hoisted";

if (true) {
    let blockVar = "Inside block";
    console.log(blockVar); // Works
}

// console.log(blockVar); 

let num = 10;

num = 10;
console.log("= 10", num);

num += 5;
console.log("+= ", num);

num -= 3;
console.log("-= ", num);

num *= 2;
console.log("*= ", num);

num /= 4;
console.log("/= ", num);

num %= 3;
console.log("%= ", num);



console.log(5 == "5");  
// true → values are equal (type is ignored)

console.log(5 === "5"); 
// false → values are equal but types are different (number vs string)

console.log(true == 1);  
// true → type coercion happens

console.log(true === 1); 
// false → strict comparison checks both value and type


// Store setup
const storeName = "Neosamvic Store";
let itemCount = 0;
let totalPrice = 0;
const taxRate = 0.075;

// Add items (example prices)
let item1 = 1500;
let item2 = 2300;
let item3 = 1200;

// Adding item 1
itemCount++;
totalPrice += item1;

// Adding item 2
itemCount++;
totalPrice += item2;

// Adding item 3
itemCount++;
totalPrice += item3;

// Calculate tax
let tax = totalPrice * taxRate;
console.log("Tax:", tax);

// Final total
let finalTotal = totalPrice + tax;
console.log("Final Total:", finalTotal);

// Receipt summary
console.log("----- RECEIPT -----");
console.log("Store:", storeName);
console.log("Items Bought:", itemCount);
console.log("Subtotal:", totalPrice);
console.log("Tax:", tax);
console.log("Total:", finalTotal);


  






