let cells=document.querySelectorAll(".cell");
let status=document.getElementById("status");

let currentPlayer="X";

let game=["","","","","","","","",""];

const winPatterns=[
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

cells.forEach((cell,index)=>{
cell.addEventListener("click",()=>{

if(game[index]==""){
game[index]=currentPlayer;
cell.textContent=currentPlayer;

checkWinner();

currentPlayer=currentPlayer=="X"?"O":"X";
}

});
});

function checkWinner(){

for(let pattern of winPatterns){

let[a,b,c]=pattern;

if(game[a] && game[a]==game[b] && game[a]==game[c]){
status.innerHTML=game[a]+" Wins!";
return;
}

}

if(!game.includes("")){
status.innerHTML="Draw!";
}

}

function restartGame(){
location.reload();
}