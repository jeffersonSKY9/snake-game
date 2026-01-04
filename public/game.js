const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 15;
let snake;
let direction;
let food;
let score;
let gameLoop = null;
let isRunning = false;
let gameSpeed = 120;


function startGame() {
  snake = [{ x: 150, y: 150 }];
  direction = "RIGHT";
  food = randomFood();
  score = 0;
  isRunning = true;

  const difficulty = document.getElementById("difficulty").value;

  if (difficulty === "easy") gameSpeed = 180;
  if (difficulty === "medium") gameSpeed = 120;
  if (difficulty === "hard") gameSpeed = 80;
  if (difficulty === "veryhard") gameSpeed = 50;

  document.getElementById("score").innerText = score;
  document.getElementById("startBtn").style.display = "none";
  document.getElementById("gameOver").classList.add("hidden");

  if (gameLoop) clearInterval(gameLoop);
  gameLoop = setInterval(game, gameSpeed);
}


document.addEventListener("keydown", changeDirection);

function game() {
  if (!isRunning) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  snake.forEach((part, i) => {
    ctx.fillStyle = i === 0 ? "lime" : "green";
    ctx.fillRect(part.x, part.y, box, box);
  });

  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  let headX = snake[0].x;
  let headY = snake[0].y;

  if (direction === "LEFT") headX -= box;
  if (direction === "UP") headY -= box;
  if (direction === "RIGHT") headX += box;
  if (direction === "DOWN") headY += box;

  if (headX === food.x && headY === food.y) {
    score++;
    document.getElementById("score").innerText = score;
    food = randomFood();
  } else {
    snake.pop();
  }

  const newHead = { x: headX, y: headY };

  if (
    headX < 0 || headY < 0 ||
    headX >= canvas.width || headY >= canvas.height ||
    collision(newHead, snake)
  ) {
    endGame();
    return;
  }

  snake.unshift(newHead);
}

function endGame() {
  isRunning = false;
  clearInterval(gameLoop);

  document.getElementById("finalScore").innerText = score;
  document.getElementById("gameOver").classList.remove("hidden");
}

function changeDirection(e) {
  if (!isRunning) return;

  if (e.keyCode === 37 && direction !== "RIGHT") direction = "LEFT";
  if (e.keyCode === 38 && direction !== "DOWN") direction = "UP";
  if (e.keyCode === 39 && direction !== "LEFT") direction = "RIGHT";
  if (e.keyCode === 40 && direction !== "UP") direction = "DOWN";
}

function collision(head, body) {
  return body.some(p => p.x === head.x && p.y === head.y);
}

function randomFood() {
  return {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
  };
}

function setDirection(dir) {
  if (!isRunning) return;

  if (dir === "LEFT" && direction !== "RIGHT") direction = "LEFT";
  if (dir === "UP" && direction !== "DOWN") direction = "UP";
  if (dir === "RIGHT" && direction !== "LEFT") direction = "RIGHT";
  if (dir === "DOWN" && direction !== "UP") direction = "DOWN";
}

