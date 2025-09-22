const users = process.argv[2];
const choices = ["rock", "paper", "scissors"]; //list of game elements

const fromUser = users.toLowerCase(); //all to lower
//cheking
if (!fromUser || !choices.includes(fromUser)){
    console.log("Something went wrong.Please, type: rock, paper or scissors");
    process.exit();
}

let fromComp = choices[Math.floor(Math.random() * 3)]; //random 1 to 3
console.log(`You: ${fromUser}\nComputer: ${fromComp}`); //choices


// the same- win -lose
if (fromUser === fromComp){
        console.log("Draw!!!Try again");
    }else if (
        (fromUser === "rock" && fromComp === "scissors")||
        (fromUser === "paper" && fromComp === "rock")||
        (fromUser === "scissors" && fromComp === "paper")
    ){
        console.log("You win!");
    } else {
        console.log("You lose!");
    }


