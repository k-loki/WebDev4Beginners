let poweredON = false;
let gameOver = false;
let strict = false;
let compTurn = true;
let score = 0;

const turnCounter = document.getElementById("turn");
const powerBtn = document.getElementById("on");
const startBtn = document.getElementById("start");
const strictBtn = document.getElementById("strict");

const topleft = document.getElementById("topleft");
const topright = document.getElementById("topright");
const bottomleft = document.getElementById("bottomleft");
const bottomright = document.getElementById("bottomright");


// quadrants are counted in clockwise direction starting from left top
// 1 2
// 4 3
const quadDict = {
    '0' : topleft,
    '1' : topright,
    '2' : bottomright,
    '3' : bottomleft
}

const lightUpColors = {
    '0' : "lightgreen",
    '1' :  'tomato',
    '2' : 'skyblue',
    '3' : 'yellow'
}



function pickRandomQuadrants(n) {
    // returns array of n elements
    const pickedQuads = []
    // pick any quadrant randomly - 'n' times
    for (let i=1; i<n+1; i++ ) {
        const randomQuad = Math.floor(Math.random() * (4 - 0) + 0);;
        pickedQuads.push(randomQuad)
    }
    return pickedQuads
}

function display(quadrantsArray) {
    for (let quadNum of quadrantsArray) {
        let quad = quadDict[quadNum];
        quad.style.background = lightUpColors[quadNum];

        // Clear the background color after a delay (e.g., 500 milliseconds)
        setTimeout(() => {
            quad.style.background = ""; // Reset to default background color
        }, 500); // Adjust the duration as needed
    }
}   



powerBtn.addEventListener("click", () => {
    // if poweredON show "--" counter
    if (powerBtn.checked) {
        poweredON = true;
        turnCounter.innerHTML = "---";
    } else {
        turnCounter.innerHTML = "";
    }
});

startBtn.addEventListener("click", ()=> {startGame(10)});

function startGame(nRounds) {
    console.log("Game starts now!")
    if (poweredON) {
        const randQuadrants = pickRandomQuadrants(nRounds);
        console.log(randQuadrants);
        turnCounter.innerText = score
        
        // game is for 20 rounds! fornow
        for (var i = 1; i <= nRounds; i++) {  
            console.log(i)
            // play returns whetehre the player is successful in that round
            // 1 round is 1 compTurn + 1 PlayerTurn
            var curQuads = randQuadrants.slice(0, i)
            console.log(curQuads)

            const roundResult = play(curQuads);
            if (roundResult) {
                score += 1;
                turnCounter.innerText = score;
            } else {
                gameOver = true;
                console.log("Game Over:", gameOver)
                break;
            }
        }
    }
}

function play(curQuads) {
    display(curQuads);
    const player = [];
    return true

}

if (gameOver) {
    // some message that game is Over along with score displayed.
}
