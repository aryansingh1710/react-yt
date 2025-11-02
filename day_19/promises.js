fetch("https://api.github.com/users")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);

    const parent = document.getElementById("first");
    for(let i = 0; i < data.length; i++){
      const image = document.createElement("img");
      image.src = data[i].avatar_url;
      image.style.width = "140px";
      image.style.height = "140px";
      image.style.borderRadius = "10px";
      image.style.gap="50px"
      parent.append(image);
    }
  })
  .catch((err) => {
    const parent = document.getElementById("first");
    parent.textContent = err.message;
  });
