const rockBtn = document.getElementById("rock-btn");
const paperBtn = document.getElementById("paper-btn");
const scissorsBtn = document.getElementById("scissors-btn");
const deleteBtn = document.getElementById("delete-btn");

rockBtn.addEventListener("click", () => {
  //console.log('clicked')
  playGame("rock")
});

paperBtn.addEventListener("click", () => {
  //console.log('clicked')
  playGame("paper")
});

scissorsBtn.addEventListener("click", () => {
  //console.log('clicked')
  playGame("scissors")
});

deleteBtn.addEventListener("click", () =>{
  score.wins = 0,
  score.losses = 0,
  score.ties = 0
  localStorage.removeItem;
})

let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
}

function playGame(playerMove) {
  const computerMove = pickComputerMove();
  let result = "";
  if (playerMove === "rock") {
    if (computerMove === "rock"){
      result = "Tie!"
    }else if (computerMove === "paper"){
      result = "You win!"
    }else if (computerMove === "scissors"){
      result = "You lose!"
    }
  }

  if (playerMove === "paper"){
    if(computerMove === "rock"){
      result = "You win!"
    }else if(computerMove === "paper"){
      result = "Tie!"
    }else if(computerMove === "scissors"){
      result = "You lose!"
    }
  }

  if (playerMove === "scissors") {
    if (computerMove === "rock") {
      result = "You win!";
    } else if (playerMove === "paper") {
      result = "You lose!";
    } else if (playerMove === "scissors") {
      result = "Tie!";
    }
  }
    if (result === "You win!"){
      score.wins++;
    }else if (result === "You lose!"){
      score.losses++;
    }else if (result === "Tie!"){
      score.ties++;
    }
    localStorage.setItem('score', JSON.stringify(score));

    alert(`You picked ${playerMove}. Computer picked ${computerMove}. 
      ${result}  Wins: ${score.wins}  Losses: ${score.losses}  Ties: ${score.ties}`);

}

function pickComputerMove() {
  const randomNumber = Math.random();
  let computerMove = "";
  if (randomNumber < 1 / 3 && randomNumber >= 0) {
    computerMove = "rock";
  } else if (randomNumber < 2 / 3 && randomNumber >= 1 / 3) {
    computerMove = "paper";
  } else if (randomNumber < 1 && randomNumber >= 2 / 3) {
    computerMove = "scissors";
  }
  return computerMove;
}
