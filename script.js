const board = document.getElementById("board");

const size = 9;
const mineCount = 10;
let mines = [];

function createBoard() {
  for (let i = 0; i < size * size; i++) {
    const box = document.createElement("div");
    box.classList.add("box");
    board.appendChild(box);
  }
}

function placeMines() {
  while (mines.length < mineCount) {
    const spot = Math.floor(Math.random() * size * size);
    if (!mines.includes(spot)) {
      mines.push(spot);
    }
  }
}

function countNeighbors(index) {
  const row = Math.floor(index / size);
  const col = index % size;
  let count = 0;

  for (let r = row - 1; r <= row + 1; r++) {
    for (let c = col - 1; c <=
