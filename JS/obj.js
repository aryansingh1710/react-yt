// // // const user={
// // //     name:"Alice",
// // //     age:30,
// // //     city:"New York",
// // //     profession:"Engineer"
// // // }
// // // console.log(user);

// // // // Accessing properties
// // // console.log(user.name); // Dot notation
// // // console.log(user["age"]); // Bracket notation

// // // user.address="123 Main St";
// // // console.log(user);
// // // user.age=31;
// // // console.log(user);

// // // delete user.city;
// // // console.log(user);

// // // console.log(Object.keys(user)); // Get all keys
// // // console.log(Object.values(user)); // Get all values
// // // console.log(Object.entries(user)); // Get key-value pairs

// // // for(const key in user){
// // //     console.log(key,":",user[key]);
// // // }

// // // // object destructuring
// // // // const {name,profession}=user;
// // // // console.log(name);
// // // // console.log(profession);

// // // // Array destructuring
// // // // const arr=["Red","Green","Blue"];
// // // // const [firstColor,secondColor]=arr;
// // // // console.log(firstColor);
// // // // console.log(secondColor);

// // // for( let [key,value] of Object.entries(user)){
// // //     console.log(key,"=>",value)
// // // }

// // let ar={
// //     name:"Bob",
// //     age:25,
// //     city:"Los Angeles",
// //     greeting:function(){
// //         console.log("Hello, my name is "+this.name);
// //     }
// // }

// // ar.greeting();

// const pr={
//     name:"Charlie",
//     age:28,
//     address:{
//         street:"456 Elm St",
//         city:"Chicago",
//         zip:"60601"
//     }
// }
// console.log(pr.address.city);

// const vi={...pr}
// vi.name="David"
// console.log(pr.name);
// console.log(vi.name);

// // deep copy
// const dw=structuredClone(pr);
// dw.address.city="San Francisco";
// console.log(pr.address.city);
// console.log(dw.address.city);