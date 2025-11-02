const button = document.querySelector("button");
const h2 = document.createElement("h2");
document.body.appendChild(h2);

button.addEventListener("click", () => {
  const lovePercent = Math.floor(Math.random() * 101); // 0–100 inclusive
  h2.textContent = `💖 Love Percentage: ${lovePercent}%`;

  if (lovePercent < 30) {
    h2.style.color = "red";
  } else if (lovePercent < 70) {
    h2.style.color = "orange";
  } else {
    h2.style.color = "pink";
  }
});
