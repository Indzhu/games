const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");

let score = 0;

let ball = {
  x: 100,
  y: 100,
  r: 20,
  dx: 3,
  dy: 3
};

function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = "#ff4757";
  ctx.fill();
  ctx.closePath();
}

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawBall();

  ball.x += ball.dx;
  ball.y += ball.dy;

  if (ball.x + ball.r > canvas.width || ball.x - ball.r < 0) {
    ball.dx *= -1;
  }

  if (ball.y + ball.r > canvas.height || ball.y - ball.r < 0) {
    ball.dy *= -1;
  }

  requestAnimationFrame(update);
}

canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const dist = Math.hypot(x - ball.x, y - ball.y);

  if (dist < ball.r) {
    score++;
    scoreEl.textContent = score;

    ball.dx *= 1.1;
    ball.dy *= 1.1;
  }
});

update();
