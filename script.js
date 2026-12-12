const cells = document.querySelectorAll(".cell");
const statusMessage = document.querySelector(".status");

const scoreXDisplay = document.querySelector("#score-x");
const scoreODisplay = document.querySelector("#score-o");
const scoreDrawsDisplay = document.querySelector("#score-draws");

const restartButton = document.querySelector(".restart");
const resetScoresButton = document.querySelector(".reset-scores");

const board = Array(9).fill("");

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let currentPlayer = "X";
let gameOver = false;

let scores = {
  X: 0,
  O: 0,
  draws: 0,
};

function findWinningCombination() {
  return winningCombinations.find(([a, b, c]) => {
    return board[a] !== "" && board[a] === board[b] && board[a] === board[c];
  });
}

function updateScoreboard() {
  scoreXDisplay.textContent = scores.X;
  scoreODisplay.textContent = scores.O;
  scoreDrawsDisplay.textContent = scores.draws;
}

function restartRound() {
  board.fill("");

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "winner");
  });

  currentPlayer = "X";
  gameOver = false;
  statusMessage.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    if (gameOver || board[index] !== "") {
      return;
    }

    board[index] = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
    cell.textContent = currentPlayer;

    const winningCombination = findWinningCombination();

    if (winningCombination) {
      gameOver = true;
      scores[currentPlayer] += 1;
      updateScoreboard();

      winningCombination.forEach((cellIndex) => {
        cells[cellIndex].classList.add("winner");
      });

      statusMessage.textContent = `Player ${currentPlayer} wins!`;
      return;
    }

    if (board.every((value) => value !== "")) {
      gameOver = true;
      scores.draws += 1;
      updateScoreboard();
      statusMessage.textContent = "It's a draw!";
      return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusMessage.textContent = `Player ${currentPlayer}'s turn`;
  });
});

restartButton.addEventListener("click", restartRound);

resetScoresButton.addEventListener("click", () => {
  scores = {
    X: 0,
    O: 0,
    draws: 0,
  };

  updateScoreboard();
  restartRound();
});

updateScoreboard();
statusMessage.textContent = `Player ${currentPlayer}'s turn`;