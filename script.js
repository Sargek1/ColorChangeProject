const button = document.getElementById("colorButton");
button.onclick = function() {
  const randomColor = `rgb(${Math.floor(Math.random() * 256)}, 
                           ${Math.floor(Math.random() * 256)}, 
                           ${Math.floor(Math.random() * 256)})`;
  document.body.style.backgroundColor = randomColor;
};