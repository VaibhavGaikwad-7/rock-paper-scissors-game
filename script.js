const playBtn = document.getElementById("playBtn");
const playArea = document.getElementById("playingArea");
const roundResult = document.getElementById("round-result");
const finalResult = document.getElementById("result-msg");
const playerDisplay = document.getElementById("playerScore");
const computerDisplay = document.getElementById("computerScore");
const options = document.getElementById("options");
const computerOptions = ["Rock", "Paper", "Scissors"];
const reset = document.getElementById("reset");
const flagger = document.getElementById("flagger");

const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("Scissors");

let playerScore = 0;
let computerScore = 0;

playBtn.addEventListener("click", () => {
    playBtn.style.display = "none";
    playArea.style.display = "flex";
})

function cc() {
    let randomIndex = Math.floor(Math.random() * (2 - 0 + 1) + 0);
    return computerOptions[randomIndex];
}

function hasPlayerWonTheRound(uc, cc) {
    if (uc === "Rock" && cc === "Scissors") {
        return true;
    }
    else if (uc === "Scissors" && cc === "Paper") {
        return true;
    }
    else if (uc === "Paper" && cc === "Rock") {
        return true;
    }
    else {
        return false;
    }
}

function userClicked(uc) {
    const compChoice = cc();
    if (uc === compChoice) {
        playerDisplay.innerHTML = `Player Score: ${playerScore}<br>Player Choice: ${uc}`;
        computerDisplay.innerHTML = `Computer Score: ${computerScore}<br>Computer Choice: ${compChoice}`;
        roundResult.textContent = "It's a Tie!";
    }
    else {
        if (hasPlayerWonTheRound(uc, compChoice)) {
            playerScore++;
            playerDisplay.innerHTML = `Player Score: ${playerScore}<br>Player Choice: ${uc}`;
            computerDisplay.innerHTML = `Computer Score: ${computerScore}<br>Computer Choice: ${compChoice}`;
            roundResult.textContent = "Player won!";
        }
        else {
            computerScore++;
            playerDisplay.innerHTML = `Player Score: ${playerScore}<br>Player Choice: ${uc}`;
            computerDisplay.innerHTML = `Computer Score: ${computerScore}<br>Computer Choice: ${compChoice}`;
            roundResult.textContent = "Computer Won!";
        }
    }
    if (playerScore >= 3 || computerScore >= 3) {
        if (playerScore > computerScore) {
            finalResult.textContent = "Player won the game!";
            flagger.innerText = "Woohoo Winner!";
            flagger.style.color = "greenyellow";
        }
        else {
            finalResult.textContent = "Computer won the game!";
            flagger.innerText = "Lost. Try again?";
            flagger.style.color = "crimson";
        }
        options.style.display = "none";
        roundResult.style.display = "none";
        reset.style.display = "block";
    }
}

rock.addEventListener("click", () => {
    userClicked("Rock");
});
paper.addEventListener("click", () => {
    userClicked("Paper");
});
scissors.addEventListener("click", () => {
    userClicked("Scissors");
});


reset.addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;
    options.style.display = "flex";
    roundResult.textContent = "Let's Go";
    roundResult.style.display = "block";
    finalResult.textContent = "We'll see who wins.";
    playerDisplay.textContent = "Player Score: 0";
    computerDisplay.textContent = "Computer Score: 0";
    reset.style.display = "none";
    flagger.innerText = "";
});
