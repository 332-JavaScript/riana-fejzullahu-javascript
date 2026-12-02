let welcomeText = document.querySelector("#welcome");
let helloText = document.querySelector(".hello");

welcomeText.textContent = "Ora Sfiduese";
helloText.textContent = "Mire se vini 6767";

let teksti = document.querySelector("#text");
teksti.style.color = "#0fa1a7";

let paragrafi = document.querySelector("#paragrafi-testues");
let button = document.querySelector("#editor");

function changeColor(){
    paragrafi.style.color = "red";
}

button.addEventListener("click", changeColor);