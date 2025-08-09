console.clear();
//1.
let gameOption = ["Rock", "Paper", "Scissors"];

//2.
let playerIndex = Math.round(Math.random()+Math.random());
let computerIndex = Math.round(Math.random()+Math.random());

//3.
let playerOption = gameOption[playerIndex];
let computerOption = gameOption[computerIndex];

//4.
if(playerOption == computerOption){
    console.log("This is a tie");
}

//5.
if(playerIndex - computerIndex == 1){
    console.log("Player win");
}else if(playerIndex == 0 && computerIndex == 2){
    console.log("Player win");
}else if(computerIndex - playerIndex == 1){
    console.log("Computer win");
}else if(computerIndex == 0 && playerIndex == 2){
    console.log("Computer win");

}

//6.
console.log("Player : "+playerOption+ " VS. Computer : "+ computerOption);
