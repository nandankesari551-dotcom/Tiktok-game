const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

const labels = ["Top left", "Top center", "Top right", "Middle left", "Middle center", "Middle right", "Bottom left", "Bottom center", "Bottom right"];

function RestartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 11a8.1 8.1 0 1 1-2.4-5.8L20 7.6M20 3v4.6h-4.6" />
    </svg>
  );
}

function App() {
  const [board, setBoard] = React.useState(Array(9).fill(""));
  const [currentPlayer, setCurrentPlayer] = React.useState("X");
  const [gameActive, setGameActive] = React.useState(true);
  const [result, setResult] = React.useState("");
  const [round, setRound] = React.useState(1);

  const winningLine = React.useMemo(() => {
    return WINNING_LINES.find(([a, b, c]) =>
      board[a] && board[a] === board[b] && board[a] === board[c]
    ) || [];
  }, [board]);

  const play = (index) => {
    if (!gameActive || board[index]) return;

    const nextBoard = [...board];
    nextBoard[index] = currentPlayer;
    setBoard(nextBoard);

    const winning = WINNING_LINES.find(([a, b, c]) =>
      nextBoard[a] && nextBoard[a] === nextBoard[b] && nextBoard[a] === nextBoard[c]
    );

    if (winning) {
      setGameActive(false);
      setResult(currentPlayer === "X" ? "Player 1 wins!" : "Player 2 wins!");
      return;
    }

    if (nextBoard.every(Boolean)) {
      setGameActive(false);
      setResult("It's a draw!");
      return;
    }

    setCurrentPlayer((player) => player === "X" ? "O" : "X");
  };

  const restart = () => {
    setBoard(Array(9).fill(""));
    setCurrentPlayer("X");
    setGameActive(true);
    setResult("");
    setRound((value) => value + 1);
  };

  const status = result || (currentPlayer === "X"
    ? "Player 1, make your move"
    : "Player 2, make your move");

  return (
    <main className={`game-shell round-${round % 2}`}>
      {result && result !== "It's a draw!" && (
        <div className="celebration" aria-hidden="true">
          {Array.from({ length: 18 }, (_, index) => (
            <i key={index} style={{ "--i": index }} />
          ))}
        </div>
      )}

      <header className="game-header">
        <div>
          <p className="eyebrow">Classic game</p>
          <h1>Tic <span>Tac</span> Toe</h1>
        </div>
        <button className="icon-button" type="button" onClick={restart} aria-label="Restart game" title="Restart game">
          <RestartIcon />
        </button>
      </header>

      <section className="players" aria-label="Players">
        <div className={`player ${gameActive && currentPlayer === "X" ? "active" : ""}`}>
          <span className="player-mark x-mark">X</span>
          <span className="player-name">Player 1</span>
        </div>
        <div className={`player ${gameActive && currentPlayer === "O" ? "active" : ""}`}>
          <span className="player-mark o-mark">O</span>
          <span className="player-name">Player 2</span>
        </div>
      </section>

      <p className={`status ${result ? "finished" : ""}`} aria-live="polite">{status}</p>

      <div className="board" aria-label="Tic Tac Toe board">
        {board.map((value, index) => (
          <button
            key={index}
            className={`cell ${value ? value.toLowerCase() : ""} ${winningLine.includes(index) ? "winner" : ""}`}
            type="button"
            onClick={() => play(index)}
            aria-label={`${labels[index]}${value ? `, ${value}` : ""}`}
            disabled={!gameActive || Boolean(value)}
          >
            {value && <span>{value}</span>}
          </button>
        ))}
      </div>

      <button className="restart-button" type="button" onClick={restart}>
        <RestartIcon />
        New game
      </button>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
