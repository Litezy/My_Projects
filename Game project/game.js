let gpa2 = document.querySelector('#gpa-2')
let hd1 = document.querySelector('.hd1')
let hd2 = document.querySelector('.hd2')
let container2 = document.querySelector('.cont')
let purchase = document.querySelector('.purchase')
let level2 = document.querySelector('.level2')
let wrong = document.querySelector('.wrong')
let right = document.querySelector('.right')
let restart = document.querySelector(".restart");
let reset = document.querySelector(".reset");
let level = document.querySelector(".level");
let levelNum = 1;
let gpa = document.querySelector(".gpa");
let randomNum = Math.floor(Math.random() * 1) + 1;
let output = document.querySelector(".pee");
let input = document.querySelector("input");
let label = document.querySelector("label");
let duration = 0;
let points = 30;
let container = document.querySelector(".container");
let submitBtn = document.querySelector(".submit");
let chances = document.querySelector(".chances");
let currentChance = 0;
let maxChance = 3;
let diff;
gpa.innerHTML = `Total GPA <br>${points}`;
gpa.style.color = 'orange'
let chancesOutput = `Number of Guesses: ${currentChance}/${maxChance}`;
chances.innerHTML = chancesOutput;

function resetGame() {
    if(currentChance >= maxChance && points >=20){
        output.innerHTML = `Game Over!!! <br>
        Purchase 1 life with your ${points} points`;
        output.style.fontSize = "1.5rem";
        output.style.color = "red";
        output.style.fontWeight = "800";
        currentChance++;
        chancesOutput = `Number of Guesses: ${currentChance}/${maxChance}`;
        reset.style.visibility = "hidden";
        chances.innerHTML = "";
        purchase.style.visibility = "visible";
        container.style.height = "70vh";
        duration = 0;
        clearInterval();
        input.value = '';
    }
    
    else if (currentChance >= maxChance) {
        output.innerHTML = "Game Over!!!";
        output.style.fontSize = "2rem";
        output.style.color = "red";
        output.style.fontWeight = "800";
        currentChance++;
        chancesOutput = `Number of Guesses: ${currentChance}/${maxChance}`;
        reset.style.visibility = "hidden";
        chances.innerHTML = "";
        restart.style.visibility = "visible";
        container.style.height = "70vh";
    }
   else  if (points === 60) {
        levelNum++;
        output.innerHTML = `Congrats, Level Upgraded to Level ${levelNum}`;
        level.innerHTML = `Level ${levelNum}`;
        chances.innerHTML = '';
        reset.style.visibility = "hidden";
        level2.style.visibility = 'visible'
        
    } 
    else if (points === 90) {
        levelNum++;
        output.innerHTML = `Congrats, Level Upgraded to Level ${levelNum}`;
        level.innerHTML = `Level ${levelNum}`;
        randomNum = Math.floor(Math.random() * 1) + 1;
        randomBtn.style.visibility = "visible";
        input.style.visibility = "hidden";
        label.style.visibility = "hidden";
        input.value = "";
        reset.style.visibility = "hidden";
        duration = 0;
        clearInterval();
        
    } 
   
    
    else {
        randomNum = Math.floor(Math.random() * 1) + 1;
        randomBtn.style.visibility = "visible";
        input.style.visibility = "hidden";
        label.style.visibility = "hidden";
        output.innerHTML = "";
        input.value = "";
        output.style.color = "black !important";
        reset.style.visibility = "hidden";
        duration = 0;
        clearInterval();
    }
}

let randomBtn = document.querySelector(".random");
randomBtn.addEventListener("click", guessFunc);

function guessFunc() {
    let starter = setInterval(timer, 100);
    function timer() {
        if (duration === 5) {
            clearInterval(starter);
            output.innerHTML = "";
            randomBtn.style.visibility = "hidden";
            input.style.visibility = "visible";
            label.style.visibility = "visible";
            inputFunc();
        } else {
            duration++;
            output.style.visibility = "visible";
            output.innerHTML = duration;
            output.style.color = "black";
            output.style.fontSize= '1rem'
        }
    }
}

input.addEventListener("input", inputFunc);

function inputFunc() {
  if (parseInt(input.value)) {
        submitBtn.style.visibility = "visible";
    }
}

let submit = document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    output.innerHTML = randomNum;
    submitBtn.style.visibility = "hidden";
    reset.style.visibility = "visible";
    container.style.height = "70vh";

    let userGuess = parseInt(input.value);
    if (userGuess === randomNum) {
        label.style.visibility = "hidden";
        input.style.visibility = "hidden";
        points += 10;
        maxChance++;
        currentChance++
        chancesOutput = `Number of Guesses: ${currentChance}/${maxChance}`;
        chances.innerHTML = chancesOutput;
        gpa.innerHTML = `Total GPA <br>${points}`;
        gpa.style.color = 'green'
        output.innerHTML = `CORRECT! <br> Your guess: ${userGuess}<br>
    Random Number:${randomNum}`;
        output.style.color = "green";
    }
    else {
        label.style.visibility = "hidden";
        input.style.visibility = "hidden";
        points -= 10;
        currentChance++;
        chancesOutput = `Number of Guesses: ${currentChance}/${maxChance}`;
        chances.innerHTML = chancesOutput;
        gpa.innerHTML = `Total GPA <br>${points}`;
        gpa.style.color = 'red'
        diff = maxChance - currentChance;
        output.innerHTML = `WRONG! <br> Your guess: ${userGuess}<br>
    Random Number:${randomNum} <br>
    Chances Remaining:${diff}`;
        output.style.fontSize = "1rem";
        output.style.color = "red";
    }
});
reset.addEventListener("click", (e) => {
    e.preventDefault();
    container.style.height = "62vh";
    resetGame();
});
restart.addEventListener("click", () => {
    location.reload();
});


level2.addEventListener('click',()=>{
    container.style.display = 'none'
    container2.style.display = 'block'
    hd1.style.display = 'none'
    hd2.style.display = 'block'
})

purchase.addEventListener('click', (e)=>{
 e.preventDefault()
 resetGame()
 randomBtn.style.visibility = 'visible'
 purchase.style.visibility= 'hidden'
 output.innerHTML ='';
 points = 0
 gpa.innerHTML = `Total GPA <br>${points}`;
 maxChance++;
 chancesOutput = `Number of Guesses: ${currentChance}/${maxChance}`;
})
