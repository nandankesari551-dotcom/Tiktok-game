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
let currentPlayer = "X";
let gameActive = true;

function updateActivePlayer() {
  playerX.classList.toggle("active", gameActive && currentPlayer === "X");
  playerO.classList.toggle("active", gameActive && currentPlayer === "O");
}

function celebrate() {
  const colors = ["#55e6ff", "#ff66cc", "#ffd166", "#91f5d1", "#ffffff"];

  for (let burstIndex = 0; burstIndex < 7; burstIndex += 1) {
    setTimeout(() => {
      const burst = document.createElement("div");
      burst.className = "cracker-burst";
      burst.setAttribute("aria-hidden", "true");
      burst.style.left = `${18 + burstIndex * 16 + (burstIndex % 2) * 4}%`;
      burst.style.top = `${24 + (burstIndex % 3) * 17}%`;

      for (let i = 0; i < 28; i += 1) {
        const spark = document.createElement("i");
        spark.style.setProperty("--angle", `${i * (360 / 28)}deg`);
        spark.style.setProperty("--distance", `${95 + (i % 6) * 16}px`);
        spark.style.setProperty("--spark-color", colors[(i + burstIndex) % colors.length]);
        spark.style.animationDelay = `${(i % 4) * 18}ms`;
        burst.appendChild(spark);
      }

      document.body.appendChild(burst);
      setTimeout(() => burst.remove(), 2200);
    }, burstIndex * 170);
  }

  for (let i = 0; i < 140; i += 1) {
    const confetti = document.createElement("i");
    confetti.className = "confetti-piece";
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.background = colors[i % colors.length];
    confetti.style.animationDuration = `${2.8 + Math.random() * 2.2}s`;
    confetti.style.animationDelay = `${Math.random() * 0.55}s`;
    confetti.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    confetti.style.setProperty("--spin", `${360 + Math.random() * 720}deg`);
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 6000);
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

  document.querySelectorAll(".cracker-burst, .confetti-piece").forEach((piece) => piece.remove());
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
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer === "X" ? "x" : "o");
    finishMove(index);
  });
});

document.querySelectorAll(".restart").forEach((button) => {
  button.addEventListener("click", restart);
});

updateActivePlayer();
