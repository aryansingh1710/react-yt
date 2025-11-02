// Get the result element
const result = document.getElementById("result");

// Set the date of Olympics Opening Ceremony
const olympicsDate = new Date("July 26, 2028 20:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    let distance = olympicsDate - now;

    if (distance < 0) {
        result.innerHTML = "The Olympics have started!";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    distance %= 1000 * 60 * 60 * 24;

    const hours = Math.floor(distance / (1000 * 60 * 60));
    distance %= 1000 * 60 * 60;

    const minutes = Math.floor(distance / (1000 * 60));
    distance %= 1000 * 60;

    const seconds = Math.floor(distance / 1000);

    result.innerHTML = `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;
}, 1000);
