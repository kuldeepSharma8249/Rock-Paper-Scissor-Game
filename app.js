let userscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorepara=document.querySelector("#user-score");
const compScorepara=document.querySelector("#comp-score");

const genCompchoice=()=>{
    // rock ,paper ,scissors
    const options=["rock","paper","scissor"];
    const randomIdx=Math.floor(Math.random()*3);
    return options[randomIdx];
}

const drawGame=()=>{
    msg.innerText="Game was draw . play again.";
    msg.style.backgroundColor="#081b31"
}
const showWinner=(userwin,userChoice,compChoice)=>{
    if(userwin){
        userscore++;
        userScorepara.innerText=userscore;
        msg.innerText=`you win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }else{
        compscore++;
        compScorepara.innerText=compscore;
        msg.innerText=`you lose. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}
const playGame=(userChoice)=>{
    // generate computer choice
    const compChoice=genCompchoice();
    if(userChoice==compChoice){
        // draw
        drawGame();
    }else{
        let userwin=true;
        if(userChoice=="rock"){
            userwin= compChoice=="paper"?false:true;
        }else if(userChoice=="paper"){
            userwin= compChoice=="scissor"?false:true;
        }else if(userChoice=="scissor"){
            userwin= compChoice=="rock"?false: true;
        }
        showWinner(userwin,userChoice,compChoice);
    }
}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});