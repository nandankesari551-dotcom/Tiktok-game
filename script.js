const board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButtons = [document.getElementById("restart"), document.getElementById("restart-wide")];
const playerX = document.getElementById("player-x");
const playerO = document.getElementById("player-o");

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function checkResult() {
  for (const [a, b, c] of winningLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      gameActive = false;
      [a, b, c].forEach((index) => cells[index].classList.add("winner"));
      statusText.textContent = board[a] === "X" ? "Player 1 wins!" : "Player 2 wins!";
      updateActivePlayer("");
      return;
    }
  }

  if (board.every((cell) => cell !== "")) {
    gameActive = false;
    statusText.textContent = "It's a draw — so close!";
    updateActivePlayer("");
  }
}

function updateActivePlayer(player) {
  playerX.classList.toggle("active", player === "X");
  playerO.classList.toggle("active", player === "O");
}

function play(index) {
  if (!gameActive || board[index] !== "") return;

  board[index] = currentPlayer;
  cells[index].textContent = currentPlayer;
  cells[index].classList.add(currentPlayer.toLowerCase());
  checkResult();

  if (gameActive) {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = currentPlayer === "X" ? "Player 1, make your move" : "Player 2, make your move";
    updateActivePlayer(currentPlayer);
  }
}

function restart() {
  board.fill("");
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player 1, make your move";
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "winner");
  });
  updateActivePlayer("X");
}

cells.forEach((cell) => {
  cell.addEventListener("click", () => play(Number(cell.dataset.index)));
});

restartButtons.forEach((button) => button.addEventListener("click", restart));
