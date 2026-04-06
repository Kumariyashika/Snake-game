const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let box = 20;
let snake = [{ x: 200, y: 200 }];
let direction = "RIGHT";

//  Random Food Generate
let food = {
  x: Math.floor(Math.random() * 20) * box,
  y: Math.floor(Math.random() * 20) * box
};

//  Control (Left / Right / Up / Down)
document.addEventListener("keydown", changeDirection);

function changeDirection(event) {
  if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
  else if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
}

//  Game Loop
function draw() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, 400, 400);

  // Snake draw
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "lime" : "green";
    ctx.fillRect(part.x, part.y, box, box);
  });

  // Food draw
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  // Move snake head
  let headX = snake[0].x;
  let headY = snake[0].y;

  if (direction === "LEFT") headX -= box;
  if (direction === "UP") headY -= box;
  if (direction === "RIGHT") headX += box;
  if (direction === "DOWN") headY += box;

  // Wrap (Ek taraf se dusri taraf)
  if (headX < 0) headX = 380;
  if (headX >= 400) headX = 0;
  if (headY < 0) headY = 380;
  if (headY >= 400) headY = 0;

  let newHead = { x: headX, y: headY };

  // Check food collision
  if (headX === food.x && headY === food.y) {
    food = {
      x: Math.floor(Math.random() * 20) * box,
      y: Math.floor(Math.random() * 20) * box
    };
  } else {
    snake.pop();
  }

  // Self collision (Game Over)
  if (collision(newHead, snake)) {
    clearInterval(game);
    alert("Game Over ");
  }

  snake.unshift(newHead);
}

//  Collision check
function collision(head, body) {
  return body.some(part => part.x === head.x && part.y === head.y);
}

let game = setInterval(draw, 100);