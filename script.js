

let button = document.getElementById("button");
let input = document.getElementById("input");
let display = document.getElementById("display");
let score = document.getElementById("score");
let points = 10;

button.addEventListener("click", game);

function game() {
  let random = Math.floor(Math.random() * 10 + 1);
  console.log(random);
  

  let gennum = document.getElementById("gennum");
  gennum.innerText = random;

  if (input.value == random) {
    display.innerText = "You Won";
    points = points + 1;
    score.innerText = "Points :" + points;
  } else {
    display.innerText = "You lost";
    points = points - 1;
    score.innerText = "Points :" + points;
  }
}


