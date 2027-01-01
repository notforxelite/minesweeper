const board = document.getElementById("board");

const size = 9;
const mineCount = 10;
let mines = [];
let gameOver = false;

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

let boxes = document.querySelectorAll(".box");

function revealBox(i) {
	if (gameOver) return;
  const box = boxes[i];
	if (box.classList.contains("flag")) return;
  if (box.classList.contains("r")) return;
  box.classList.add("r");

  if (mines.includes(i)) {
    box.classList.add("mine");
    box.textContent = "\u{1F4A3}";
	  endGame();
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
function toggleFlag(i) {
	if (gameOver) return;
	const box = boxes[i];
	if (box.classList.contains("r")) return;

	if (box.classList.contains("flag")) {
		box.classList.remove("flag");
		box.textContent = "";
	} else {
		box.classList.add("flag");
		box.textContent = "\u{1F6A9}";
	}
}

function endGame () {
	gameOver = true;
	mines.forEach(m => {

boxes[m].classList.remove("flag");
boxes[m].classList.add("r", "mine");
boxes[m].textContent = "\u{1F4A3}";
	});
}


function addListeners() {
	boxes.forEach((box, i) => {
		box.addEventListener("click", () => revealBox(i));
		box.addEventListener("contextmenu", (e) => {
			e.preventDefault();
			toggleFlag(i);
		});
	});
}

function resetGame() {
	board.innerHTML = "";
	mines = [];
	gameOver = false;
	createBoard();
	placeMines();
	boxes = document.querySelectorAll(".box");
	addListeners();
}

document.getElementById("reset").addEventListener("click", resetGame);
addListeners();
