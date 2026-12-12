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

statusMessage.textContent = `Player ${currentPlayer}'s turn`;

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    if (board[index] !== "") {
      return;
    }

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusMessage.textContent = `Player ${currentPlayer}'s turn`;
  });
});