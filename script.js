const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

const labels = ["Top left", "Top center", "Top right", "Middle left", "Middle center", "Middle right", "Bottom left", "Bottom center", "Bottom right"];

function getWinningLine(board) {
  return WINNING_LINES.find(([a, b, c]) =>
    board[a] && board[a] === board[b] && board[a] === board[c]
  ) || [];
}

function installVanillaFallback() {
  const board = Array(9).fill("");
  let player = "X";
  let active = true;
  const cells = document.querySelectorAll(".cell");
  const status = document.getElementById("status");
  const playerX = document.getElementById("player-x");
  const playerO = document.getElementById("player-o");

  function refreshTurn() {
    playerX.classList.toggle("active", active && player === "X");
    playerO.classList.toggle("active", active && player === "O");
  }

  function restart() {
    board.fill("");
    player = "X";
    active = true;
    status.textContent = "Player 1, make your move";
    status.classList.remove("finished");
    cells.forEach((cell) => {
      cell.textContent = "";
      cell.className = "cell";
    });
    refreshTurn();
  }

  cells.forEach((cell) => cell.addEventListener("click", () => {
    const index = Number(cell.dataset.index);
    if (!active || board[index]) return;
    board[index] = player;
    cell.textContent = player;
    cell.classList.add(player.toLowerCase());
    const win = getWinningLine(board);
    if (win.length) {
      active = false;
      win.forEach((position) => cells[position].classList.add("winner"));
      status.textContent = player === "X" ? "Player 1 wins!" : "Player 2 wins!";
      status.classList.add("finished");
      refreshTurn();
      return;
    }
    if (board.every(Boolean)) {
      active = false;
      status.textContent = "It's a draw!";
      status.classList.add("finished");
      refreshTurn();
      return;
    }
    player = player === "X" ? "O" : "X";
    status.textContent = player === "X" ? "Player 1, make your move" : "Player 2, make your move";
    refreshTurn();
  }));

  document.querySelectorAll(".restart").forEach((button) => button.addEventListener("click", restart));
}

if (window.React && window.ReactDOM) {
  const h = React.createElement;

  function RestartIcon() {
    return h("span", null, "↻");
  }

  function App() {
    const [board, setBoard] = React.useState(Array(9).fill(""));
    const [player, setPlayer] = React.useState("X");
    const [active, setActive] = React.useState(true);
    const [result, setResult] = React.useState("");
    const winningLine = getWinningLine(board);

    function play(index) {
      if (!active || board[index]) return;
      const next = [...board];
      next[index] = player;
      setBoard(next);

      if (getWinningLine(next).length) {
        setActive(false);
        setResult(player === "X" ? "Player 1 wins!" : "Player 2 wins!");
      } else if (next.every(Boolean)) {
        setActive(false);
        setResult("It's a draw!");
      } else {
        setPlayer(player === "X" ? "O" : "X");
      }
    }

    function restart() {
      setBoard(Array(9).fill(""));
      setPlayer("X");
      setActive(true);
      setResult("");
    }

    const status = result || (player === "X" ? "Player 1, make your move" : "Player 2, make your move");

    return h("main", { className: "game-shell" },
      result && result !== "It's a draw!" && h("div", { className: "celebration", "aria-hidden": "true" },
        ...Array.from({ length: 18 }, (_, i) => h("i", { key: i, style: { "--i": i } }))
      ),
      h("header", { className: "game-header" },
        h("div", null, h("p", { className: "eyebrow" }, "Classic game"), h("h1", null, "Tic ", h("span", null, "Tac"), " Toe")),
        h("button", { className: "icon-button", type: "button", onClick: restart, "aria-label": "Restart game" }, h(RestartIcon))
      ),
      h("section", { className: "players", "aria-label": "Players" },
        h("div", { className: `player ${active && player === "X" ? "active" : ""}` }, h("span", { className: "player-mark x-mark" }, "X"), h("span", { className: "player-name" }, "Player 1")),
        h("div", { className: `player ${active && player === "O" ? "active" : ""}` }, h("span", { className: "player-mark o-mark" }, "O"), h("span", { className: "player-name" }, "Player 2"))
      ),
      h("p", { className: `status ${result ? "finished" : ""}`, "aria-live": "polite" }, status),
      h("div", { className: "board", "aria-label": "Tic Tac Toe board" },
        ...board.map((value, index) => h("button", {
          key: index,
          className: `cell ${value ? value.toLowerCase() : ""} ${winningLine.includes(index) ? "winner" : ""}`,
          type: "button",
          onClick: () => play(index),
          "aria-label": `${labels[index]}${value ? `, ${value}` : ""}`,
          disabled: !active || Boolean(value)
        }, value && h("span", null, value)))
      ),
      h("button", { className: "restart-button", type: "button", onClick: restart }, h(RestartIcon), " New game")
    );
  }

  ReactDOM.createRoot(document.getElementById("root")).render(h(App));
} else {
  installVanillaFallback();
}
