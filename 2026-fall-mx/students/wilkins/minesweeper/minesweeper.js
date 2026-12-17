//
// GAME CONSTANTS
//

// The board matrix contains mines and number of adjacent mines.
const MINE = Symbol("MINE");

// Used in the moves matrix.
const HIDE = Symbol("HIDE");
const SHOW = Symbol("SHOW");
const FLAG = Symbol("FLAG");
const QUESTION = Symbol("QUESTION");
const EXPLOSION = Symbol("EXPLOSION");

const SPOT_SIZE = 40;
const FONT = `${(SPOT_SIZE * 4) / 5}px Arial`;
const MAX_BOARD_HEIGHT = 16;
const TOTAL_MINES = {
  9: {
    easy: 10,
    medium: 12,
    hard: 16,
  },
  12: {
    easy: 18,
    medium: 22,
    hard: 28,
  },
  16: {
    easy: 30,
    medium: 40,
    hard: 50,
  },
  30: {
    hard: 99,
  },
};

const html = {
  gameBoard: null,
  settingsForm: null,
  canvas: null,
};
let screen;

const settings = {
  size: null,
  difficulty: null,
};
let boardSize, boardHeight;
let minesLeft;

let board = [];
let moves = [];

const audio = {
  flag: null,
  empty: null,
  explosion: null,
  win: null,
};
const image = {
  mine: null,
};

//
// HELPER FUNCTIONS
//

function randomInteger(low, high) {
  return Math.floor(low + Math.random() * (high + 1 - low));
}

// Converts canvas coordinates into board position.
function getBoardPosition({ x, y }) {
  return {
    x: Math.floor(x / SPOT_SIZE),
    y: Math.floor(y / SPOT_SIZE),
  };
}

function newBoard(width, height, totalMines) {
  board = [];
  moves = [];

  let x = 0;
  while (x < width) {
    board[x] = [];
    moves[x] = [];

    let y = 0;
    while (y < height) {
      board[x][y] = 0;
      moves[x][y] = HIDE;
      y++;
    }
    x++;
  }

  // Generate mines.
  let i = 0;
  while (i < totalMines) {
    let x, y;
    do {
      x = randomInteger(0, width - 1);
      y = randomInteger(0, height - 1);
    } while (board[x][y] === MINE);
    board[x][y] = MINE;
    i++;
  }

  // Draw the grid.
  board.forEach((row, x) => {
    screen.fillStyle = "rgb(0 0 0)";

    if (x === 0) {
      row.forEach((spot, y) => {
        //
      });
    }
  });

  // Calculate adjacent mines.
  board.forEach((row, x) => {
    row.forEach((spot, y) => {
      if (spot !== MINE) {
        // Look at the 8 adjacent spots.
        [
          { x: -1, y: -1 },
          { x: 0, y: -1 },
          { x: 1, y: -1 },
          { x: -1, y: 0 },
          { x: 1, y: 0 },
          { x: -1, y: 1 },
          { x: 0, y: 1 },
          { x: 1, y: 1 },
        ].forEach((offset) => {
          if (board?.[x + offset.x]?.[y + offset.y] === MINE) {
            board[x][y]++;
          }
        });
      }

      // Draw the spot.
      drawSpot(x, y);
    });
  });
}

// Draws one square on the board.
function drawSpot(x, y) {
  screen.font = FONT;
  screen.fillStyle = "rgb(0 0 0)";
  if (board[x][y] === MINE) {
    screen.drawImage(
      image.mine,
      x * SPOT_SIZE,
      y * SPOT_SIZE,
      SPOT_SIZE,
      SPOT_SIZE,
    );
  } else {
    screen.fillText(
      board[x][y],
      x * SPOT_SIZE + SPOT_SIZE / 4,
      (y + 1) * SPOT_SIZE - SPOT_SIZE / 5,
      SPOT_SIZE,
    );
  }
}

// Hides an element by adding the "hide" class to it.
function hide(element) {
  element.classList.add("hide");
}

// Un-hides an element by removing the "hide" class from it.
function show(element) {
  element.classList.remove("hide");
}

//
// EVENT LISTENERS
//

function clickOnBoard(event) {
  event.preventDefault();

  const type = event.type;
  console.log({ type, event });
}

function rightClickOnBoard(event) {
  event.preventDefault();

  const type = event.type;
  console.log({ type, event });
}

function submitStartForm(event) {
  event.preventDefault();

  // Update settings.
  const data = new FormData(html.settingsForm);
  settings.size = Number.parseInt(data.get("size"), 10);
  settings.difficulty = data.get("difficulty");

  startGame();
}

//
// GAME MECHANICS
//

function startGame() {
  // Use settings to set up board.
  boardSize = boardHeight = settings.size;
  if (boardHeight > MAX_BOARD_HEIGHT) {
    boardHeight = MAX_BOARD_HEIGHT;
  }

  // Resize canvas.
  html.canvas.width = boardSize * SPOT_SIZE;
  html.canvas.height = boardHeight * SPOT_SIZE;

  minesLeft = TOTAL_MINES[boardSize][settings.difficulty];
  newBoard(boardSize, boardHeight, minesLeft);

  show(html.gameBoard);
  hide(html.settingsForm);
}

function setup() {
  // Find document elements.
  html.gameBoard = document.getElementById("minesweeper-board");
  html.settingsForm = document.getElementById("minesweeper-start");
  html.canvas = document.getElementById("minesweeper-canvas");

  document.querySelectorAll(".minesweeper-media").forEach((element) => {
    const name = element.dataset.name;
    switch (element.localName) {
      case "audio":
        audio[name] = element;
        break;
      case "img":
        image[name] = element;
        break;
    }
  });

  // Canvas setup
  screen = html.canvas.getContext("2d");

  // Add event listeners.
  html.canvas.addEventListener("click", clickOnBoard);
  html.canvas.addEventListener("contextmenu", clickOnBoard);
  html.settingsForm.addEventListener("submit", submitStartForm);

  hide(html.gameBoard);
}
setup();
