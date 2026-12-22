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
  const shell = document.querySelector(".game-shell");
  if (shell.querySelector(".celebration")) return;

  const celebration = document.createElement("div");
  celebration.className = "celebration";
  celebration.setAttribute("aria-hidden", "true");

  for (let i = 0; i < 18; i += 1) {
    const piece = document.createElement("i");
    piece.style.setProperty("--i", i);
    celebration.appendChild(piece);
  }

  shell.appendChild(celebration);
  setTimeout(() => celebration.remove(), 1200);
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

  document.querySelector(".celebration")?.remove();
  updateActivePlayer();
}

function finishMove(index) {
  const line = winningLines.find(([a, b, c]) =>
    board[a] && board[a] === board[b] && board[a] === board[c]
  );

  if (line) {
    gameActive = false;
    line.forEach((position) => cells[position].classList.add("winner"));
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
