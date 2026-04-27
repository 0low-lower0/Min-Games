const canvas = document.getElementById('runnerCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const statusDisplay = document.getElementById('status');

const game = {
  running: false,
  dead: false,
  score: 0,
  speed: 6,
  obstacleDelay: 0,
  obstacles: [],
  jumpVelocity: 0,
  gravity: 0.7,
  player: { x: 60, y: 160, width: 40, height: 40, dy: 0, jumping: false, grounded: true },
};

function resetRunner() {
  game.running = false;
  game.dead = false;
  game.score = 0;
  game.speed = 6;
  game.obstacleDelay = 0;
  game.obstacles = [];
  game.player.y = 160;
  game.player.dy = 0;
  game.player.jumping = false;
  game.player.grounded = true;
  statusDisplay.textContent = 'Press Space to start';
  scoreDisplay.textContent = 'Score: 0';
  drawScene();
}

function startRunner() {
  if (game.running) return;
  game.running = true;
  game.dead = false;
  game.score = 0;
  game.speed = 6;
  statusDisplay.textContent = 'Running...';
  requestAnimationFrame(step);
}

function step() {
  if (!game.running || game.dead) return;
  updateRunner();
  drawScene();
  requestAnimationFrame(step);
}

function updateRunner() {
  game.score += 0.1;
  game.speed = 6 + Math.floor(game.score / 20);
  scoreDisplay.textContent = `Score: ${Math.floor(game.score)}`;

  if (game.obstacleDelay <= 0) {
    spawnObstacle();
    game.obstacleDelay = 80 + Math.random() * 80;
  }
  game.obstacleDelay -= 1;

  if (!game.player.grounded) {
    game.player.dy += game.gravity;
    game.player.y += game.player.dy;
    if (game.player.y >= 160) {
      game.player.y = 160;
      game.player.dy = 0;
      game.player.grounded = true;
      game.player.jumping = false;
    }
  }

  game.obstacles.forEach(obstacle => {
    obstacle.x -= game.speed;
  });
  game.obstacles = game.obstacles.filter(obstacle => obstacle.x + obstacle.width > -20);

  for (const obstacle of game.obstacles) {
    if (checkCollision(game.player, obstacle)) {
      triggerDeath();
      return;
    }
  }
}

function spawnObstacle() {
  const height = 30 + Math.random() * 35;
  const width = 18 + Math.random() * 18;
  game.obstacles.push({ x: canvas.width + 20, y: 180 - height, width, height });
}

function drawScene() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawGround();
  drawPlayer();
  game.obstacles.forEach(drawObstacle);
  drawScoreTrail();
}

function drawGround() {
  ctx.fillStyle = '#4a525f';
  ctx.fillRect(0, 190, canvas.width, 28);
  for (let x = 0; x < canvas.width; x += 40) {
    ctx.fillStyle = '#344051';
    ctx.fillRect((x + (Math.floor(game.score) % 40)) % canvas.width, 198, 24, 4);
  }
}

function drawPlayer() {
  ctx.fillStyle = '#f8f9fb';
  ctx.fillRect(game.player.x, game.player.y, game.player.width, game.player.height);
  ctx.fillStyle = '#0b0f14';
  ctx.fillRect(game.player.x + 8, game.player.y + 10, 8, 6);
}

function drawObstacle(obstacle) {
  ctx.fillStyle = '#fbc02d';
  ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
}

function drawScoreTrail() {
  ctx.fillStyle = 'rgba(251, 192, 45, 0.15)';
  ctx.fillRect(0, 0, canvas.width, 4);
}

function checkCollision(a, b) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

function triggerDeath() {
  game.dead = true;
  game.running = false;
  statusDisplay.textContent = 'You crashed! Complete a minigame to keep running.';
  startRandomMinigame();
}

function jump() {
  if (!game.player.grounded || game.dead) return;
  game.player.dy = -12;
  game.player.grounded = false;
  game.player.jumping = true;
}

function onMinigameResult(success) {
  if (success) {
    statusDisplay.textContent = 'Minigame won! Returning to the runner...';
    setTimeout(() => {
      resetRunner();
      startRunner();
    }, 700);
  } else {
    statusDisplay.textContent = 'Game over. Refresh to try again.';
    game.running = false;
    game.dead = true;
    setTimeout(() => {
      showOverlay('Game Over', 'You lost the minigame. Refresh the page to restart.', 'Reload');
      overlayButton.onclick = () => location.reload();
    }, 300);
  }
}

document.addEventListener('keydown', event => {
  if (event.code === 'Space') {
    event.preventDefault();
    if (!game.running && !game.dead) {
      startRunner();
    }
    jump();
  }
});

canvas.addEventListener('click', () => {
  if (!game.running && !game.dead) {
    startRunner();
  }
  jump();
});

resetRunner();
