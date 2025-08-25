const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware pour servir les fichiers statiques dans /public
app.use(express.static(path.join(__dirname, "public")));

// Fonctions Sudoku (même logique que dans le frontend)
function isValid(board, row, col, num) {
  for (let i = 0; i < 9; i++) {
    if (board[row][i] === num || board[i][col] === num) return false;
    const boxRow = 3 * Math.floor(row / 3) + Math.floor(i / 3);
    const boxCol = 3 * Math.floor(col / 3) + i % 3;
    if (board[boxRow][boxCol] === num) return false;
  }
  return true;
}

function solve(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;
            if (solve(board)) return true;
            board[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function generateSudoku() {
  let board = Array.from({ length: 9 }, () => Array(9).fill(0));
  for (let i = 0; i < 9; i++) {
    let num = Math.floor(Math.random() * 9) + 1;
    while (!isValid(board, i, i, num)) {
      num = Math.floor(Math.random() * 9) + 1;
    }
    board[i][i] = num;
  }

  solve(board);

  return board;
}

function copyBoard(board) {
  return board.map(row => row.slice());
}

function removeCells(board, count = 45) {
  const newBoard = copyBoard(board);
  while (count > 0) {
    const row = Math.floor(Math.random() * 9);
    const col = Math.floor(Math.random() * 9);
    if (newBoard[row][col] !== 0) {
      newBoard[row][col] = 0;
      count--;
    }
  }
  return newBoard;
}

// API qui génère une nouvelle grille
app.get("/api/sudoku", (req, res) => {
  const fullBoard = generateSudoku();
  const puzzleBoard = removeCells(fullBoard, 45);

  res.json({
    solution: fullBoard,
    puzzle: puzzleBoard
  });
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
