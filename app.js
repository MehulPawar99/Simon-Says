let gameSeq = []
let userSeq = []

let btns = ["green", "yellow", "red", "pink"]
let gameStarted = false
let level = 0
let highScore = Number(localStorage.getItem("highScore")) || 0;
document.getElementById("highScore").innerText = highScore;
document.getElementById("currentLevel").innerText = level;
if (level > highScore) {
    highScore = level;
    localStorage.setItem("highScore", highScore);
    document.getElementById("highScore").innerText = highScore;
}
document.getElementById("currentLevel").innerText = 0;





let h2 = document.querySelector("h2")

document.addEventListener("keypress", function(){
    if(gameStarted == false){
        console.log("game is started")
        gameStarted = true
        levelUp()
    }
})

function gameFlash(btn){
    btn.classList.add("flash")
    setTimeout(function(){
        btn.classList.remove("flash")
    }, 250)

}

function userFlash(btn){
    btn.classList.add("userFlash")
    setTimeout(function(){
        btn.classList.remove("userFlash")
    }, 250)

}

function levelUp(){
    userSeq = []
    level++
    h2.innerText = `Level ${level}`

    let randIdx = Math.floor(Math.random()*3)
    let randColor = btns[randIdx]
    let randBtn = document.querySelector(`.${randColor}`)
    gameSeq.push(randColor)
    console.log(gameSeq)
    gameFlash(randBtn)
    trackHScore()
}

function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000)
        }
    } else{
        h2.innerHTML = `Game Over! Your score was ${level} <br>Press any key to start`
        document.querySelector("body").style.backgroundColor = "red"
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white"
        }, 150)
        reset()
    }
}

function presBtn(){
    let btn = this
    userFlash(btn)

    userColor = btn.getAttribute("id")
    userSeq.push(userColor)
    checkAns(userSeq.length - 1)
}

let allBtns = document.querySelectorAll(".btn")
for(btn of allBtns){
    btn.addEventListener("click", presBtn)
}

function reset(){
    gameSeq = []
    userSeq = []
    level = 0
    gameStarted = false 
}