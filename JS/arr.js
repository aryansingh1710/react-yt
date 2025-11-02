// // Array in js is a special variable, which can hold more than one value at a time.
// // Array in js is pass by reference type.
// // Array in js is mutable i.e. we can change the elements of an array even after its creation.
// // Arrays are used to store multiple values in a single variable.
// // Arrays are a special type of object.
// let fruits=["Apple","Banana","Orange","Grapes"];
// console.log(fruits)
// console.log(typeof fruits)

// // Slice method in Array 
// let citrus = fruits.slice(1, 3);
// console.log(citrus);

// Splice method in Array
// let removedItems = fruits.splice(2, 1, "Mango", "Pineapple");
// console.log(fruits); // Output: ["Apple", "Banana", "Mango", "Pineapple"]
// console.log(removedItems); // Output: ["Orange"]

// Merging two arrays
let vegetables = ["Carrot", "Potato"];
// let allItems = fruits.concat(vegetables);
// console.log(allItems); // Output: ["Apple", "Banana", "Orange", "Grapes", "Carrot", "Potato"]

// Spread Operator to merge four arrays
let leafyVegetables = ["Spinach", "Lettuce"];
let rootVegetables = ["Beetroot", "Turnip"];
let allVegetables = [...vegetables, ...leafyVegetables, ...rootVegetables];
console.log(allVegetables); // Output: ["Carrot", "Potato", "Spinach", "Lettuce", "Beetroot", "Turnip"]
// console.log(allVegetables.toString())
// console.log(allVegetables.join(" - "))
// console.log(allVegetables.indexOf("Lettuce"))
// console.log(allVegetables.includes("Potato"))
allVegetables.sort()
console.log(allVegetables)
allVegetables.reverse()
console.log(allVegetables)

// Because of hetrogenous data type in array we cant use sort directly
let mixedArray=[ "Banana", 45, "Apple", 12, "Grapes", 7 ,true]
mixedArray.sort()
console.log(mixedArray) // it will sort as string

// for sorting numbers in ascending order
mixedArray=[ 45, 7, 12, 89, 3 ,100, 56]
mixedArray.sort((a,b)=>a-b)
console.log(mixedArray)