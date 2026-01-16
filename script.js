const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
let gameInterval;

/* ---------- ИГРА 1: ПОЙМАЙ КВАДРАТ ---------- */
function startCatch() {
    clearInterval(gameInterval);
    let score = 0;

    canvas.onclick = function (e) {
        let x = e.offsetX;
        let y = e.offsetY;

        if (
            x > square.x && x < square.x + square.size &&
            y > square.y && y < square.y + square.size
        ) {
            score++;
            moveSquare();
        }
    };

    let square = {
        x: 100,
        y: 100,
        size: 40
    };

    function moveSquare() {
        square.x = Math.random() * (canvas.width - square.size);
        square.y = Math.random() * (canvas.height - square.size);
    }

    gameInterval = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "red";
        ctx.fillRect(square.x, square.y, square.size, square.size);
        ctx.fillStyle = "black";
        ctx.fillText("Очки: " + score, 10, 20);
    }, 30);
}

/* ---------- ИГРА 2: ПИНГ-ПОНГ ---------- */
function startPong() {
    clearInterval(gameInterval);

    let paddle = {
        x: 200,
        y: 380,
        width: 100,
        height: 10
    };

    let ball = {
        x: 250,
        y: 200,
        dx: 3,
        dy: 3,
        r: 8
    };

    document.onmousemove = function (e) {
        let rect = canvas.getBoundingClientRect();
        paddle.x = e.clientX - rect.left - paddle.width / 2;
    };

    gameInterval = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Мяч
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.closePath();

        // Платформа
        ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);

        ball.x += ball.dx;
        ball.y += ball.dy;

        if (ball.x < 0 || ball.x > canvas.width) ball.dx *= -1;
        if (ball.y < 0) ball.dy *= -1;

        if (
            ball.y + ball.r > paddle.y &&
            ball.x > paddle.x &&
            ball.x < paddle.x + paddle.width
        ) {
            ball.dy *= -1;
        }

        if (ball.y > canvas.height) {
            alert("Игра окончена");
            startPong();

        }const clickSound = document.getElementById("clickSound");

function playClickSound() {
    clickSound.currentTime = 0; // сброс, чтобы можно было часто нажимать
    clickSound.play();
    if (
    x > square.x && x < square.x + square.size &&
    y > square.y && y < square.y + square.size
) {
    playClickSound();
    score++;
}

}

    }, 20);
}
