let board = [];
let moves = [];
const HIDDEN = Symbol("HIDDEN");
const FLAG = Symbol("FLAG");
const QUESTION = Symbol("QUESTION");
const UNHIDDEN = Symbol("UNHIDDEN");
const BOMB = Symbol("BOMB");
const EXPLOSION = Symbol("EXPLOSION");

let boardSize = 9;
let x, y;

function buildBoard() {
  board = [];
  moves = [];
  x = 0;

  while (x < boardSize) {
    board[x] = [];
    moves[0] = [];

    y = 0;
    while (y < boardSize) {
      board[x][y] = 0;
      moves[x][y] = HIDDEN;
    }
    x++;
  }
}
