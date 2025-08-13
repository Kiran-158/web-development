let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");
const reset = document.querySelector("#reset");

reset.addEventListener("click", () => {
   changeValue();
   
});

const changeValue = () => {
    userScore =0;
    userscorepara.innerText = userScore;
    compScore=0;
   compscorepara.innerText = compScore;
   msg.innerHTML = "Play,Your Move!";
   msg.style.backgroundColor = "#081b31";
};

const genComputerChoice = () => {
    let options = ["rock","paper","scissors"];
    let comChoice = options[Math.floor(Math.random() * 3)];
    return comChoice;
};

const drawGame = () => {
    msg.innerHTML = "Game Draw, Play again";
    msg.style.backgroundColor = "#081b31";
};

const showWinner =(userWin , userchoice, computerChoice) => {
    if(userWin){
        userScore++;
        userscorepara.innerText = userScore;
        msg.innerHTML = `you Win!your ${userchoice} beats ${computerChoice} `;
        msg.style.backgroundColor = "green";
    }else{
        compScore++;
        compscorepara.innerText = compScore;
        msg.innerHTML = `computer Win. ${computerChoice} beats your ${userchoice} `;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userchoice) => {
    const computerChoice = genComputerChoice();
    if (userchoice === computerChoice){
        drawGame();
    }else {
        let userWin = true;
        if(userchoice === "rock"){
            userWin = computerChoice === "paper"? false:true;
        }else if (userchoice === "paper"){
            userWin = computerChoice === "rock"? true:false;
        }else{
            userWin = computerChoice === "rock"? false:true;
        }
        showWinner(userWin, userchoice,computerChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click",() => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    });
});

