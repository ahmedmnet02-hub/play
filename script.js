const player = document.getElementById("player");
const ball = document.getElementById("ball");
const scoreDisplay = document.getElementById("score");

let score = 0;
let ballX = Math.random() * window.innerWidth;
let ballY = 0;
let speed = 3;

// تحريك اللاعب بالماوس
document.addEventListener("mousemove", (e) => {
    player.style.left = e.clientX - 60 + "px";
});

function gameLoop() {
    const gameArea = document.getElementById("game-area");
    const areaWidth = gameArea.offsetWidth;
    const areaHeight = gameArea.offsetHeight;

    ballY += speed;
    ball.style.top = ballY + "px";
    ball.style.left = ballX + "px";

    // لو الكرة وصلت تحت
    if (ballY > areaHeight - 60) {
        const playerX = player.offsetLeft;
        if (ballX > playerX && ballX < playerX + 120) {
            score++;
            scoreDisplay.textContent = "Score: " + score;
        }

        // إعادة الكرة من فوق
        ballY = 0;
        ballX = Math.random() * areaWidth;
        speed += 0.3;
    }

    requestAnimationFrame(gameLoop);
}

gameLoop();