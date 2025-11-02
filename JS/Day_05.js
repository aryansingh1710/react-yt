// // // let b=123.654
// // // console.log(b.toFixed(2)); // "123.65"
// // // console.log(b.toFixed(0)); // "124"
// // // // But i want remind you that toFixed returns a string representation of the number, not a number itself.
// // // console.log(typeof b.toFixed(2)); // "string"

// // // let c=987.321
// // // console.log(c.toPrecision(4)); // "987.3"
// // // console.log(c.toPrecision(2)); // "9.9e+2"

// // // // It's important to note that both toFixed and toPrecision round the number as necessary based on the specified digits.

// // // console.log(Math.random());

// // // Saatebazi ka Game

// // console.log(Math.random()*10);
// // console.log(Math.floor(Math.random()*10)+1);

// // // Dice Roll Game
// // console.log(Math.floor(Math.random()*6)+1);

// // // Math.random()*MaximumNo.OfOutcomes + MinimumN.OfOutcomes

// // // It's used to generate random numbers within a specific range.
// // // console.log(Math.floor(Math.random()*(Max-Min+1))+Min);

// // // Otp Generation
// // console.log(Math.floor(Math.random()*(9999-1000+1))+1000)

// const now=new Date();

// console.log(now.toString())

const now=Date.now()
console.log(now);
 console.log(new Date(now).toString());