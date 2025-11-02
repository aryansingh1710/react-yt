const quotes = [
  "The best way to get started is to quit talking and begin doing. – Walt Disney",
  "Don’t let yesterday take up too much of today. – Will Rogers",
  "It’s not whether you get knocked down, it’s whether you get up. – Vince Lombardi",
  "If you are working on something exciting, it will keep you motivated. – Steve Jobs",
  "Success is not in what you have, but who you are. – Bo Bennett",
  "Hard work beats talent when talent doesn’t work hard. – Tim Notke",
  "Dream bigger. Do bigger.",
  "The secret of getting ahead is getting started. – Mark Twain",
  "Push yourself, because no one else is going to do it for you.",
  "Don’t watch the clock; do what it does. Keep going. – Sam Levenson",
  "Great things never come from comfort zones.",
  "Success doesn’t just find you. You have to go out and get it.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "Don’t stop when you’re tired. Stop when you’re done.",
  "Wake up with determination. Go to bed with satisfaction.",
  "Do something today that your future self will thank you for.",
  "Little things make big days.",
  "It always seems impossible until it’s done. – Nelson Mandela",
  "Don’t wait for opportunity. Create it.",
  "Sometimes later becomes never. Do it now."
];
const button = document.querySelector("button");
const h1=document.querySelector("h1");
button.addEventListener("click",()=>{
    const index=Math.floor(Math.random()*quotes.length);
    h1.textContent=quotes[index];
})