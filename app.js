let gameSeq = [];  // fixed name
let userSeq = [];
let btns = ['red', 'yellow', 'green', 'purple'];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

// Start game on key press or screen tap
function startGame() {
    if (!started) {
        console.log("Game started!!");
        started = true;
        level = 0;
        gameSeq = [];
        levelUp();
    }
}

document.addEventListener("keypress", startGame);
document.addEventListener("click", function (e) {
    // Avoid starting if clicking game buttons mid-game
    if (!e.target.classList.contains("btn")) {
        startGame();
    }
});

// Flash animation
function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 200);
}

// Level up
function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);

    // Flash the new color
    btnFlash(randBtn);
}

// Check the user's answer
function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 700);
        }
    } else {
        h2.innerHTML = `Game Over! Your Score was <b>${level}</b><br>Press Any Key or Tap to Restart...`;
        reset();
    }
}

// Handle button clicks
function btnPress() {
    let btn = this;
    btnFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

// Reset game state
function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
