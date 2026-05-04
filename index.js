console.log("Hello world")


const name ="williams"
console.log(name) 

let status = 2
console.log(typeof status)

let className;

console.log(className)



const persons
 = {
    name: "williams",
    age: 20,
    status: true,
}

console.table(persons)

console.log(persons.age)



const myArray=["williams",123,false,true,null,undefined,{name:"williams",age:20,status:true},["applies"]]
console.log(myArray)



let x =20
x+=1
console.log(x)


const fullName = "Williams Ojei"; // fixed information
let ages = 20; // can change
let enjoysCoding = true;
let animal = "red";


// Formatted introduction
console.log(`Hello! My name is ${fullName}. I am ${ages} years old and I enjoy coding: ${enjoysCoding} true. I have a pet ${animal}.`); 


const student = {
    fullName: "Williams Ojei",
    age: 20,
    grade:20

}  


//console.log(finalTotal)

const weekDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

const day = new Date().getDay() 

console.log(weekDays[day])

let myNum =5.3
console.log(Math.round(myNum))

let number = [1,2,3,4,5,6,7,8,9,10] 

console.log(Math.max(...number))

let random= Math.floor(Math.random() * 100 + 1)

console.log(random)



const greet = (name) => `Hello ${name} Welcome to JavaScript programming.`;

console.log(greet("Williams"))




const greet2  = function(name) {return `hello, ${name}!`};















let myString = "c la s s"

console.log(myString.trim().toUpperCase())

console.log(myString.includes("z"))


myString.split(",")

console.log(myString[0])
 let myNumber = 100.56455454

 console.log(myNumber.toFixed(2))


 function addNumbers(num1, num2) {return num1+num2}
 console.log(addNumbers(10,2))


 let collection = [1,2,"blue","car","fortnite"]

 collection.splice(2, 2)
console.log(collection)  

function cleanString(str) {
  return str
    .trim() // remove extra whitespace
    .toLowerCase() // normalize casing first
    .replace(/\b\w/g, char => char.toUpperCase()) // proper case
    .replace('Javascript', 'JavaScript'); // fix specific word
}

// Test input
const raw = '   my name is [williams] and i am learning JAVASCRIPT!   ';
const cleaned = cleanString(raw);

console.log(cleaned); 

// Total character count
console.log(cleaned.length);

// Check if it starts with "My"
console.log(cleaned.startsWith('My'));

// Split into words array
const words = cleaned.split(' ');
console.log(words);

// Log the 3rd word (index 2)
console.log(words[2]);

function generateSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-'); // replace spaces with hyphens
}

// Example
console.log(generateSlug('Hello World')); // hello-world

const product = {
  id: 1,
  name: 'Laptop',
  price: 1200,
  stock: 10,
  category: 'Electronics',
  inStock: true
};

console.log(Object.keys(product));
console.log(Object.values(product));
console.log(Object.values(product));
Object.entries(product).forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});
const newProduct = {
  ...product,
  brand: 'Dell'
};

console.log(newProduct);
Object.freeze(product);

// product.price = 999; ❌ won't change
console.log(product);
let description = '';

Object.entries(product).forEach(([key, value]) => {
  description += `${key}: ${value}\n`;
});

console.log(description);
const original = ['banana','apple','mango','orange','grape'];
// push
original.push('pineapple');
console.log(original);

// pop
original.pop();
console.log(original);

// shift
original.shift();
console.log(original);

// splice
original.splice(1, 1, 'watermelon');
console.log(original);     

let numbers =[1,2,3,4,5,6,7,8,9,10] 
const sorted = numbers.sort((a,b) => { return b-a})
console.log(sorted) 

console.log(numbers.slice(0,4))
console.log(numbers)
const newArray = collection.concat(numbers)
console.log(newArray)
let hobbies = ["reading", "swimming", "coding"]
console.log(`My hobbies are: ${hobbies.join(", ")}`)
console.log(hobbies.at(-1))
const each = hobbies.forEach((item, index) => console.log(`${index + 1}. ${item}`))
console.log(each)
const mapped = numbers.map((item) => item ** 2)
console.log(mapped)
const printEven = numbers.filter(num => num % 2 === 0)
console.log(printEven)
const printOdd = numbers.filter(num => num % 2 !== 0)
console.log(printOdd)
const printEvenFind = numbers.find(num => num % 2 ===0)
console.log(printEvenFind)
const reduce = numbers.reduce((acc, curr) => acc + curr, 0)
console.log(reduce)
const someValues = numbers.some((item) => item >= 5)
console.log(someValues)
const allValues = numbers.every((item) => item >= 5)
console.log(allValues)

const weather = `sunny`
if (weather ===`sunny`){
    console.log("wear sunglasses")
  }  else if (weather === `foggy`){ console.log("Stay home!")}
  else{
    console.log("Do whatever")
  }
let score =10
switch (true){
    case score > 100 || score <0:
        console.log ("invalid score, score must be between 0 and 100")
        break;
    case score >= 80 || score ===69:
        console.log("B")
        break;
case score >= 60 || score ===50:
        console.log("C")
        break;
case score >= 40 || score ===40:
        console.log("D")
        break;
case score >= 20 || score ===10:
        console.log("E")
        break;
        case score >= 0|| score === 1:
        console.log("F")
        break;
    default:
        console.log("Invalid score")
}

let age =96

console.log(`You are a/an ${age <= 16 ? "minor" : age === 18 || age <= 60? "adult" : "senior citizen"}`)

// let counted =16
//  while (counted >= 16){ console.log(counted)}
//  counted--

 let items = [1,2,3,4,5,6,7,8,9,10]
 for ( const item of items){ console.log(item *2)}
  
 const human = { name:"williams", age:20, gender:"male"}

  for (const key in human)
    {console.table(`${key}: ${human[key]}`)}

console.log(getHonoursClass(95)); // First Class Honours
console.log(getHonoursClass(82)); // Second Class Honours (Upper Division)
console.log(getHonoursClass(74)); // Second Class Honours (Lower Division)
console.log(getHonoursClass(61)); // Third Class Honours
console.log(getHonoursClass(55)); // Pass
console.log(getHonoursClass(40)); // Fail
  function getHonoursClass(average) {
    switch (Math.floor(average / 10)) {
        case 10:
        case 9:
            return "First Class Honours";
        case 8:
            return "Second Class Honours (Upper Division)";
        case 7:
            return "Second Class Honours (Lower Division)";
        case 6:
            return "Third Class Honours";
        case 5:
            return "Pass";
        default:
            return "Fail";
    }
}

function getStatus(average) {
    return (average >= 50 && average <= 100) ? "pass" : "fail";
}
const students = [
{name: `Alice`, math: 88, english: 74, science:91},
{name:`Brian`, math: 45, english:62, science:38},
{name:`Cynthia`, math: 92,english:89, science:95},
{name:`David`, math: 61, english:55, science:70},
{name: `Esther`, math: 33, english:47, science:51},
]
const eachStudentsScore = students.map((students,index)=> { return students.math + students.english + students.science})
console.log(eachStudentsScore)
function setGrade(score) {
  if(score>= 90) {return "A"}else if(score>= 80){return "B"}
}
  
