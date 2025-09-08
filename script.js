
//declare variables
let displayMessage = document.getElementById("displayMessage");
let displayCard = document.getElementById("displayCard");
let displayTotal = document.getElementById("displayTotal");
let startGame = document.getElementById("startGame");
let newCard = document.getElementById("newCard");
//declare in house variables
let totalSum = "";
let booyah = false;
let storeCard = [];
let gameOver = true;

// attach events to buttons
startGame.addEventListener("click",
    start
);

newCard.onclick = addCard;


// declare random number
function randomNumber(){
    let randomness = Math.floor(Math.random() *  13) + 1//adds one so it begins from number one
    if(randomness > 10){
        return 10
    }else if(randomness === 1){
        return 11
    }else{
        return randomness
    }
}

//declare start game functions

function start(){
    gameOver = true;
    booyah = false;
    let value1 = randomNumber();
    let value2 = randomNumber();
    storeCard = [value1,value2];
    totalSum = value1 + value2;    
    baseFunction()
}


//declare blackjack base function

function baseFunction(){
    //holds the totalsum
    displayCard.textContent = "Cards: "

    for(let i = 0; i < storeCard.length; i++){
        displayCard.textContent += storeCard[i] + " ";
    }
    displayTotal.textContent = `Sum: ${totalSum}`;
    //checks all consitions of the totalsum
    if(totalSum <= 20){
        displayMessage.textContent = "do you need a new card";
        document.querySelector(".container").classList.remove("backcontent");
        displayMessage.style.color = "initial";
    }else if(totalSum === 21){
        displayMessage.textContent = "you won BlackJack";
        booyah = true;
        document.querySelector(".container").classList.add("backcontent");
        displayMessage.style.color = "green";
    }else{
        displayMessage.textContent = "game over";
        gameOver = false;
        document.querySelector(".container").classList.remove("backcontent");
        displayMessage.style.color = "initial";
    }
}


//declare new card function
function addCard(){
    if(gameOver === true && booyah === false){
        let add = randomNumber();
        // adds the new variable to the sum total
        totalSum += add;
        //push new wavuels to the add;
        storeCard.push(add);   
        // recalss the new basefunction with the new variable added
        baseFunction()
    }
}