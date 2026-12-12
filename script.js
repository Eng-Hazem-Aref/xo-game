const cells = document.querySelectorAll(".cell");
const statusMessage = document.querySelector(".status");

const board = Array(9).fill("");
let currentPlayer = "X";

statusMessage.textContent = `Player ${currentPlayer}'s turn`;