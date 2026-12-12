const cells = document.querySelectorAll(".cell");
const statusMessage = document.querySelector(".status");

const board = Array(9).fill("");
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