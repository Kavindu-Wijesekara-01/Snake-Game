let board = document.querySelector(".board");
let FoodX;
let FoodY;
let snakeBody=[]
let SnakeX = 3;
let SnakeY = 5;
let velocityX = 0;
let velocityY = 0;
let gameOver = false;
let setIntervalID;
let score = document.getElementById("score");
score.innerHTML = 0;



function randomFoodPosition(){
    FoodX = Math.floor(Math.random()*15)+1;
    FoodY = Math.floor(Math.random()*15)+1;
}

function moveSnake(e){
    if(e.key == "ArrowUp" && velocityY!=1){
        velocityX = 0;
        velocityY = -1;
    }
    else if(e.key == "ArrowDown" && velocityY!=-1){
        velocityX = 0;
        velocityY = 1;
    }
    else if(e.key == "ArrowLeft" && velocityX!=1){
        velocityX = -1;
        velocityY = 0;
    }
    else if(e.key == "ArrowRight" && velocityX!=-1){
        velocityX = 1;
        velocityY = 0;
    }

main();    
}    



//over game
function showGameOver(){
    clearInterval(setIntervalID);
    document.removeEventListener("keydown",moveSnake);
}    

function main(){
    if(gameOver){
      return showGameOver()
    }
    if(SnakeX === FoodX && SnakeY === FoodY){    // eat time
        randomFoodPosition();
        snakeBody.push([FoodX,FoodY]);
        score.innerHTML++
    }
    for (let i = snakeBody.length-1; i > 0; i--) {
        snakeBody[i]=snakeBody[i-1];
        
    }
    
    let setHtml = `<div class="food" style="grid-area: ${FoodY}/${FoodX};"></div>`;
    SnakeX+=velocityX;
    SnakeY+=velocityY;
    snakeBody[0]= [SnakeX,SnakeY];

    for (let i = 0; i < snakeBody.length; i++) {
        setHtml += `<div class="snake-head" id ="div${i}"style="grid-area: ${snakeBody[i][1]}/${snakeBody[i][0]};"></div>`;
        if(i!=0 && snakeBody[0][1] === snakeBody[i][1] && snakeBody[0][0] === snakeBody[i][0]){
            gameOver = true;
        }
        
    }

    if(SnakeX <= 0 || SnakeX >25 || SnakeY <=0 || SnakeY >25){
        gameOver = true;
    }

    board.innerHTML = setHtml;
    
}
randomFoodPosition();
main();

setIntervalID = setInterval(main,150);

document.addEventListener("keydown", moveSnake);

function reset(){
    location.reload();
}
