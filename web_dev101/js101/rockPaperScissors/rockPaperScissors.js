// window.alert("what's this??!!")
console.log(typeof window.document);

let current_score = {
  won: 0,
  lost: 0,
  drew: 0,
};

function updateScore(current_score) {
  document.getElementById(
    "score-card"
  ).innerText = `You've 
                        Won: ${current_score.won} times
                        Lost: ${current_score.lost} times
                        Drew: ${current_score.drew} times`;
}

//   console.log(typeof current_score)
function resetGame() {
  current_score.won = 0;
  current_score.lost = 0;
  current_score.drew = 0;
  updateScore(current_score);
}

function computerMove() {
  // chooses randomly (rock, paper, scissor)
  const x = Math.floor(Math.random() * 3);
  if (x === 0) {
    return "Rock";
  }
  if (x === 1) {
    return "Paper";
  } else {
    return "Scissors";
  }
}

function playGame(userInput) {
  compChoice = computerMove();
  userChoice = userInput;

  if (compChoice === userChoice) {
    // draw
    current_score.drew += 1;
  }
  // now 3 scenarios...
  if (compChoice === "Rock" && userChoice === "Paper") {
    // user wins
    current_score.won += 1;
  }
  if (compChoice === "Rock" && userChoice === "Scissors") {
    // user losses
    current_score.lost += 1;
  }
  if (compChoice === "Paper" && userChoice === "Scissors") {
    // user wins
    current_score.won += 1;
  }
  if (compChoice === "Paper" && userChoice === "Rock") {
    // user losses
    current_score.lost += 1;
  }
  if (compChoice === "Scissors" && userChoice === "Rock") {
    // user losses
    current_score.won += 1;
  }
  if (compChoice === "Scissors" && userChoice === "Paper") {
    // user wins
    current_score.lost += 1;
  }

  console.log("user choice: ", userChoice);
  console.log("computer choice:", compChoice);

  displayChoices(userChoice=userChoice, compChoice=compChoice)

  alert(`You've picked ${userChoice} and Computer picked ${compChoice}!`);

  // update score
  updateScore(current_score);
}


function displayChoices(userChoice, compChoice) {
    return 
}
