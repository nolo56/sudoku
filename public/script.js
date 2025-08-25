const gridContainer = document.getElementById("sudoku-grid");
const checkBtn = document.getElementById("check-btn");
const newGameBtn = document.getElementById("new-game-btn");
const result = document.getElementById("result");

let fullBoard = [];
let puzzleBoard = [];

function createGrid(board) {
  gridContainer.innerHTML = "";
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const input = document.createElement("input");
      input.maxLength = 1;
      input.dataset.row = row;
      input.dataset.col = col;

      if (board[row][col] !== 0) {
        input.value = board[row][col];
        input.readOnly = true;
      } else {
        input.value = "";
        input.addEventListener("input", () => {
          input.value = input.value.replace(/[^1-9]/g, '');
        });
      }

      gridContainer.appendChild(input);
    }
  }
}

function getUserBoard() {
  const inputs = gridContainer.querySelectorAll("input");
  const board = Array.from({ length: 9 }, () => Array(9).fill(0));
  inputs.forEach(input => {
    const row = parseInt(input.dataset.row);
    const col = parseInt(input.dataset.col);
    const val = parseInt(input.value);
    if (!isNaN(val)) board[row][col] = val;
  });
  return board;
}

function boardsEqual(b1, b2) {
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (b1[i][j] !== b2[i][j]) return false;
    }
  }
  return true;
}

checkBtn.addEventListener("click", () => {
  const userBoard = getUserBoard();
  const correct = boardsEqual(userBoard, fullBoard);
  result.textContent = correct ? "✅ Bravo ! Grille correcte." : "❌ Il y a des erreurs.";
});

async function fetchSudoku() {
  result.textContent = "";
  const response = await fetch("/api/sudoku");
  const data = await response.json();
  fullBoard = data.solution;
  puzzleBoard = data.puzzle;
  createGrid(puzzleBoard);
}

newGameBtn.addEventListener("click", fetchSudoku);

// Chargement initial
fetchSudoku();
