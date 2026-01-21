let currentPlayer = "X";
let cells = document.querySelectorAll(".cell");
let text = document.querySelector(".text");
let start = document.querySelector(".start");
let reset = document.querySelector(".reset");
let gameRunnig = false;

let options = ["", "", "", "", "", "", "", "", ""];

let winCoditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function cellClicked(event) {
  if (gameRunnig == true) {
    console.log(event);
    let cellIndex = this.getAttribute("cellIndex");
    console.log(cellIndex);
    updateCell(this, cellIndex);
  } else {
    return;
  }
}

const startGame = () => {
  gameRunnig = true;
  text.innerHTML = `<h1>Player ${currentPlayer}'s turn</h1>`;

  cells.forEach((cell) => {
    cell.addEventListener("click", cellClicked);
  });
};
start.addEventListener("click", startGame);

function updateCell(cell, cellIndex) {
  if (cell.innerText != "") {
    return null;
  } else {
    cell.innerText = currentPlayer;
    options[cellIndex] = currentPlayer;
  }
  console.log(options);

  checkWin();
}

function changePlayer() {
  if (gameRunnig == true) {
    currentPlayer = currentPlayer == "X" ? "O" : "X";

    text.innerHTML = `<h1>Player ${currentPlayer}'s turn</h1>`;
  }
}

function checkWin() {
  let win = false;
  for (let i in winCoditions) {
    let [a, b, c] = winCoditions[i];
    console.log([a, b, c]);

    let cellA = options[a];
    let cellB = options[b];
    let cellC = options[c];

    if (cellA == "" || cellB == "" || cellC == "") {
      continue;
    } else if (cellA == cellB && cellB == cellC && cellC == cellA) {
      win = true;
      gameRunnig = false;
      text.innerHTML = `<h1>Player ${currentPlayer} has won</h1>`;
    }
  }
  changePlayer();
}
