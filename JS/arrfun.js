// // // array.forEach(function(element, index, array) {
// // //   // code to run for each element
// // // });
// // // | Parameter            | Meaning                         |
// // // | -------------------- | ------------------------------- |
// // // | `element`            | Current element being processed |
// // // | `index` *(optional)* | Index of the current element    |
// // // | `array` *(optional)* | The entire array itself         |

// // // ⚙️ Example 1 — Basic Usage
// // let numbers = [10, 20, 30, 40];

// // numbers.forEach(function(num) {
// //   console.log(num);
// // });

// // // ⚙️ Example 2 — Using Index
// // numbers.forEach(function(num, index) {
// //   console.log(`Index: ${index}, Value: ${num}`);
// // });

// // // ⚙️ Example 3 — Using Arrow Function
// // let fruits = ["apple", "banana", "cherry"];

// // fruits.forEach(fruit => console.log(fruit.toUpperCase()));

// // // ⚙️ Example 5 — Real-world Example
// // let students = [
// //   { name: "Aryan", marks: 85 },
// //   { name: "Ravi", marks: 92 },
// //   { name: "Tina", marks: 78 }
// // ];

// // students.forEach(student => {
// //   console.log(`${student.name} scored ${student.marks}`);
// // });

// // array.filter(function(element, index, array) {
// //   // return true to keep the element
// // });
// // | Parameter            | Meaning                         |
// // | -------------------- | ------------------------------- |
// // | `element`            | Current element being processed |
// // | `index` *(optional)* | Index of the current element    |
// // | `array` *(optional)* | The entire array itself         |

// // ⚙️ Example 1 — Basic Usage
// let numbers = [5, 12, 8, 130, 44];
// let filteredNumbers = numbers.filter(function(num) {
//   return num > 10;
// });
// console.log(filteredNumbers); // [12, 130, 44]

// // ⚙️ Example 2 — Filtering Even Numbers
// let nums = [1, 2, 3, 4, 5, 6];

// let evens = nums.filter(n => n % 2 === 0);

// console.log(evens); // [2, 4, 6]

// ⚙️ Example 3 — Filtering Strings
// let fruits = ["apple", "banana", "grapes", "kiwi"];

// let longFruits = fruits.filter(fruit => fruit.length > 5);

// console.log(longFruits);