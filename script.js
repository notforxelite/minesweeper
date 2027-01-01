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
    for (let c = col - 1; c <= col + 1; c++) {
      if (r < 0 || r >= size || c < 0 || c >= size) continue;
      if (r === row && c === col) continue;
      if (mines.includes(r * size + c)) count++;
    }
  }
  return count;
}

createBoard();
placeMines();

const boxes = document.querySelectorAll(".box");

function revealBox(i) {
  const box = boxes[i];
  if (box.classList.contains("r")) return;
  box.classList.add("r");

  if (mines.includes(i)) {
    box.classList.add("mine");
    box.textContent = "💣";
    return;
  }

  const n = countNeighbors(i);
  if (n > 0) {
    box.textContent = n;
    box.classList.add("n" + n);
  } else {
    revealAround(i);
  }
}

function revealAround(index) {
  const row = Math.floor(index / size);
  const col = index % size;

  for (let r = row - 1; r <= row + 1; r++) {
    for (let c = col - 1; c <= col + 1; c++) {
      if (r < 0 || r >= size || c < 0 || c >= size) continue;
      revealBox(r * size + c);
    }
  }
}

boxes.forEach((box, i) => {
  box.addEventListener("click", () => revealBox(i));
});
