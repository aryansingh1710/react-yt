// const redButton = document.getElementById("red");
// const greenButton = document.getElementById("green");
// const blueButton = document.getElementById("blue");
// const yellowButton = document.getElementById("yellow");
// const pinkButton = document.getElementById("pink");
// redButton.addEventListener("click",()=>{
//     document.body.style.backgroundColor="red";
// })
// greenButton.addEventListener("click",()=>{
//     document.body.style.backgroundColor="green";
// })
// blueButton.addEventListener("click",()=>{
//     document.body.style.backgroundColor="blue";
// })
// yellowButton.addEventListener("click",()=>{
//     document.body.style.backgroundColor="yellow";
// })
// pinkButton.addEventListener("click",()=>{
//     document.body.style.backgroundColor="pink";
// })
const pa = document.querySelector(".p"); // selects the first element with class 'p'

pa.addEventListener("click", (e) => {
  const child = e.target;
  document.body.style.backgroundColor = child.id;
});
