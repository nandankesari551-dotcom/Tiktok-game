const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

const board = Array(9).fill("");
const cells = [...document.querySelectorAll(".cell")];
const status = document.getElementById("status");
const playerX = document.getElementById("player-x");
const playerO = document.getElementById("player-o");
const emojiXInput = document.getElementById("emoji-x");
const emojiOInput = document.getElementById("emoji-o");
const homeScreen = document.getElementById("home-screen");
const gameRoot = document.getElementById("root");
const playButton = document.getElementById("play-button");
const homeButton = document.getElementById("home-button");
let currentPlayer = "X";
let gameActive = true;

playButton.addEventListener("click", () => {
  homeScreen.hidden = true;
  gameRoot.hidden = false;
  document.body.classList.remove("home-active");
  document.body.classList.add("game-open");
});

homeButton.addEventListener("click", () => {
  gameRoot.hidden = true;
  homeScreen.hidden = false;
  document.body.classList.remove("game-open");
  document.body.classList.add("home-active");
});

function getPlayerEmoji(player) {
  const input = player === "X" ? emojiXInput : emojiOInput;
  return input.value.trim() || (player === "X" ? "X" : "O");
}

function refreshBoardEmojis() {
  cells.forEach((cell, index) => {
    cell.textContent = board[index] ? getPlayerEmoji(board[index]) : "";
  });
}

function updateActivePlayer() {
  playerX.classList.toggle("active", gameActive && currentPlayer === "X");
  playerO.classList.toggle("active", gameActive && currentPlayer === "O");
}

function celebrate() {
  const colors = ["#55e6ff", "#ff66cc", "#ffd166", "#91f5d1", "#ffffff"];
  const screenFlash = document.createElement("div");
  screenFlash.className = "screen-fireworks-flash";
  screenFlash.setAttribute("aria-hidden", "true");
  document.body.appendChild(screenFlash);
  setTimeout(() => screenFlash.remove(), 700);

  for (let burstIndex = 0; burstIndex < 18; burstIndex += 1) {
    setTimeout(() => {
      const rocketX = 3 + burstIndex * (94 / 17);
      const burstY = 12 + (burstIndex % 6) * 12;
      const rocket = document.createElement("div");
      rocket.className = "firecracker-rocket";
      rocket.style.setProperty("--rocket-x", `${rocketX}%`);
      rocket.style.setProperty("--rocket-travel", `${-(88 - burstY)}vh`);
      rocket.style.setProperty("--rocket-color", colors[burstIndex % colors.length]);
      document.body.appendChild(rocket);

      setTimeout(() => {
        rocket.remove();
        launchFirecrackerBurst(`${rocketX}%`, `${burstY}%`, colors[burstIndex % colors.length], burstIndex);
      }, 720);
    }, burstIndex * 120);
  }

  for (let i = 0; i < 240; i += 1) {
    const confetti = document.createElement("i");
    confetti.className = "confetti-piece";
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.background = colors[i % colors.length];
    confetti.style.animationDuration = `${3.2 + Math.random() * 2.4}s`;
    confetti.style.animationDelay = `${Math.random() * 1.1}s`;
    confetti.style.setProperty("--drift", `${-220 + Math.random() * 440}px`);
    confetti.style.setProperty("--spin", `${360 + Math.random() * 720}deg`);
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 7600);
  }
}

function launchFirecrackerBurst(left, top, color, burstIndex) {
  const explosion = document.createElement("div");
  explosion.className = "firecracker-explosion";
  explosion.style.left = left;
  explosion.style.top = top;
  explosion.style.setProperty("--burst-color", color);

  const flash = document.createElement("i");
  flash.className = "explosion-flash";
  explosion.appendChild(flash);

  const rings = document.createElement("i");
  rings.className = "explosion-ring";
  explosion.appendChild(rings);

  for (let i = 0; i < 32; i += 1) {
    const spark = document.createElement("i");
    spark.className = "firecracker-spark";
    spark.style.setProperty("--angle", `${i * (360 / 32)}deg`);
    spark.style.setProperty("--distance", `${150 + (i % 8) * 22}px`);
    spark.style.setProperty("--spark-color", i % 3 === 0 ? "#ffffff" : color);
    spark.style.animationDelay = `${(i % 5) * 12}ms`;
    explosion.appendChild(spark);
  }

  for (let i = 0; i < 10; i += 1) {
    const trail = document.createElement("i");
    trail.className = "firecracker-trail";
    trail.style.setProperty("--angle", `${i * 36 + burstIndex * 9}deg`);
    trail.style.setProperty("--trail-color", i % 2 ? color : "#ffffff");
    trail.style.animationDelay = `${i * 18}ms`;
    explosion.appendChild(trail);
  }

  document.body.appendChild(explosion);
  setTimeout(() => explosion.remove(), 2400);

  for (let i = 0; i < 3; i += 1) {
    setTimeout(() => {
      const burst = document.createElement("div");
      burst.className = "cracker-burst echo-burst";
      burst.setAttribute("aria-hidden", "true");
      burst.style.left = left;
      burst.style.top = top;
      document.body.appendChild(burst);
      setTimeout(() => burst.remove(), 1600);
    }, i * 100);
  }
}

function restart() {
  board.fill("");
  currentPlayer = "X";
  gameActive = true;
  status.textContent = "Player 1, make your move";
  status.classList.remove("finished");

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "winner");
    cell.disabled = false;
  });

  document.querySelectorAll(".cracker-burst, .confetti-piece, .firecracker-rocket, .firecracker-explosion, .screen-fireworks-flash").forEach((piece) => piece.remove());
  updateActivePlayer();
}

function finishMove(index) {
  const line = winningLines.find(([a, b, c]) =>
    board[a] && board[a] === board[b] && board[a] === board[c]
  );

  if (line) {
    gameActive = false;
    document.querySelector(".game-shell").classList.add("victory");
    setTimeout(() => document.querySelector(".game-shell")?.classList.remove("victory"), 2200);
    line.forEach((position, index) => {
      setTimeout(() => cells[position].classList.add("winner"), index * 150);
    });
    status.textContent = currentPlayer === "X" ? "Player 1 wins!" : "Player 2 wins!";
    status.classList.add("finished");
    cells.forEach((cell) => { cell.disabled = true; });
    celebrate();
    updateActivePlayer();
    return;
  }

  if (board.every(Boolean)) {
    gameActive = false;
    status.textContent = "It's a draw!";
    status.classList.add("finished");
    cells.forEach((cell) => { cell.disabled = true; });
    updateActivePlayer();
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  status.textContent = currentPlayer === "X"
    ? "Player 1, make your move"
    : "Player 2, make your move";
  updateActivePlayer();
}

cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    const index = Number(cell.dataset.index);
    if (!gameActive || board[index]) return;

    board[index] = currentPlayer;
    cell.textContent = getPlayerEmoji(currentPlayer);
    cell.classList.add(currentPlayer === "X" ? "x" : "o");
    finishMove(index);
  });
});

emojiXInput.addEventListener("input", refreshBoardEmojis);
emojiOInput.addEventListener("input", refreshBoardEmojis);
emojiXInput.addEventListener("focus", () => emojiXInput.select());
emojiOInput.addEventListener("focus", () => emojiOInput.select());

document.querySelectorAll(".restart").forEach((button) => {
  button.addEventListener("click", restart);
});

updateActivePlayer();
