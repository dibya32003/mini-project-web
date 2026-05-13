let userscore = 0;
let compscore = 0;

const showWinner = document.getElementById("winner");
const choices = document.querySelectorAll(".choice");

const meBtn = document.getElementById("me-score");
const compBtn = document.getElementById("comp-score");

const gencompchoice = () =>{
    const option = ["rock", "paper", "scissors"];
    const i = Math.floor(Math.random()*3);
    return option[i];
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        gamePlay(userchoice);
    })
})

const gamePlay = (userchoice) => {
    const compchoice = gencompchoice();

    if((compchoice === "rock" && userchoice === "scissors") || (compchoice === "paper" && userchoice === "rock")
        || (compchoice === "scissors" && userchoice === "paper")){
        showWinner.innerText = "Winner is Computer"
        compscore++;
        compBtn.innerText = compscore;
    }
    else if((userchoice === "rock" && compchoice === "scissors") || (userchoice === "paper" && compchoice === "rock")
        || (userchoice === "scissors" && compchoice === "paper")){
        showWinner.innerText = "Winner is User"
        userscore++;
        meBtn.innerText = userscore;
    }
    else{
        showWinner.innerText = "Draw!";
    }
}
