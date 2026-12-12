const cells = document.querySelectorAll(".cell");
const statusMessage = document.querySelector(".status");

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

statusMessage.textContent = `Player ${currentPlayer}'s turn`;

function findWinningCombination() {
  return winningCombinations.find(([a, b, c]) => {
    return board[a] !== "" && board[a] === board[b] && board[a] === board[c];
  });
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

      winningCombination.forEach((cellIndex) => {
        cells[cellIndex].classList.add("winner");
      });

      statusMessage.textContent = `Player ${currentPlayer} wins!`;
      return;
    }

    if (board.every((value) => value !== "")) {
      gameOver = true;
      statusMessage.textContent = "It's a draw!";
      return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusMessage.textContent = `Player ${currentPlayer}'s turn`;
  });
});