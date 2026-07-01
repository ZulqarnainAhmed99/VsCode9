let result;
let randomnumber;
let computerchoice;
let score;
let scoreStr = localStorage.getItem('Score')
if (scoreStr !== null) {
  score = JSON.parse(scoreStr)
}else{
  score = {
    won: 0,
    tied: 0,
    lost: 0,
  }
}

function generatecomputerchoice() {
  randomnumber = Math.random() * 3;
  if (randomnumber > 0 && randomnumber <= 1) {
    return "Bat";
  } else if (randomnumber > 1 && randomnumber <= 2) {
    return "Ball";
  } else {
    return "Stump";
  }
}
function playgame(usermove) {
  const computerchoice = generatecomputerchoice();
  if (computerchoice === usermove) {
    result = "It is a tie";
    score.tied++;
  } else if (
    (usermove === "Bat" && computerchoice === "Ball") ||
    (usermove === "Ball" && computerchoice === "Stump") ||
    (usermove === "Stump" && computerchoice === "Bat")
  ) {
    result = "User Won";
    score.won++;
  } else {
    result = "Computer Won";
    score.lost++;
  }
  document.querySelector("#result").innerText =
    `You have Choosen ${usermove} | Computer choice is ${computerchoice} | ${result}`;
    resultshower();
}
function resultshower(){
  localStorage.setItem('Score', JSON.stringify(score))
  document.querySelector("#scores").innerText =
    `Won: ${score.won} | Tied: ${score.tied} | Lost: ${score.lost}`;
}
function ClearHere() {
  localStorage.clear()
  score = {
    won: 0,
    tied: 0,
    lost: 0,
  }
  document.querySelector("#scores").innerText =
    `Won: ${score.won} | Tied: ${score.tied} | Lost: ${score.lost}`;
  document.querySelector("#result").innerText =
    `Make Your Move!`;
}