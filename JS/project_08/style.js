const body = document.querySelector("body");

body.addEventListener("click", (e) => {
  console.log(e.clientX, e.clientY);

  const circle = document.createElement("div");
  circle.classList.add("circle");

  const colors = ["red", "orange", "green", "yellow", "blue", "gold"];
  circle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

  // Fix: use e.clientX / e.clientY and add 'px' units
  circle.style.top = `${e.clientY}px`;
  circle.style.left = `${e.clientX}px`;

  body.append(circle);

  setTimeout(() => {
    circle.remove();
  }, 5000);
});
