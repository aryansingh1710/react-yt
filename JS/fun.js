// // add function
// function add(...num) {
//     let sum = 0;
//     for (let n of num) {
//         sum += n;
//     }
//     return sum;
// }
// // multiply function
// function multiply(...num) {
//     let product = 1;
//     for (let n of num) {
//         product *= n;
//     }
//     return product;
// }

// // rest operator
// function restExample(first, second, ...rest) {
//     console.log("First:", first);
//     console.log("Second:", second);
//     console.log("Rest:", rest);
// }

// const [a, b, ...others] = [1, 2, 3, 4, 5, 6];
// console.log("a:", a);
// console.log("b:", b);
// console.log("others:", others);


// // split operators
// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
// const combinedArr = [...arr1, ...arr2];
// console.log("Combined Array:", combinedArr);


// // arrow fuction
// const square = x => x * x;
// const cube = x => x * x * x;
// const add = (a, b) => a + b;

// console.log("Square of 3:", square(3));
// console.log("Cube of 3:", cube(3));
// console.log("Add 2 and 3:", add(2,3));

// // object calling in arrow function
// const person = (name, age) => ({
//     name: name,
//     age: age,
//     greet: () => `Hello, my name is ${name} and I am ${age} years old.`
// }); 

// callback function
function greet(name, callback) {
  console.log("Hello, " + name);
  callback(); // calling the callback function
}

function sayGoodbye() {
  console.log("Goodbye!");
}

greet("Aryan", sayGoodbye);

// Blinkit and zamato
function blinkitOrderPlaced(){
  console.log("We have started packing your Order");
}

function zomatoOrderPlaced(){
  console.log("We have started preparing your food");
}

function payment(amount, callback){
  console.log(`${amount} payment has initialized`);
  console.log("Payment is received");
  callback();
}
payment(500, blinkitOrderPlaced);
payment(300, zomatoOrderPlaced);