const cells = document.querySelectorAll('[data-cell]');
const board = document.getElementById('board');
const messageEl = document.getElementById('message');
const restartBtn = document.getElementById('restartBtn');

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

let isCircleTurn;

startGame();

restartBtn.addEventListener('click', startGame);

function startGame() {
  isCircleTurn = false;
  cells.forEach(cell => {
    cell.classList.remove('x', 'o');
    cell.innerText = ''; // 🟢 Clear text content
    cell.removeEventListener('click', handleClick);
    cell.addEventListener('click', handleClick, { once: true });
  });
  setMessage('');
}

function handleClick(e) {
  const cell = e.target;
  const currentClass = isCircleTurn ? 'o' : 'x';
  placeMark(cell, currentClass);

  if (checkWin(currentClass)) {
    endGame(false);
  } else if (isDraw()) {
    endGame(true);
  } else {
    isCircleTurn = !isCircleTurn;
  }
}

function placeMark(cell, mark) {
  cell.classList.add(mark);
  cell.innerText = mark.toUpperCase(); // ✅ Show X or O in the cell
}

function checkWin(currentClass) {
  return WINNING_COMBINATIONS.some(combination => {
    return combination.every(index => {
      return cells[index].classList.contains(currentClass);
    });
  });
}

function isDraw() {
  return [...cells].every(cell => {
    return cell.classList.contains('x') || cell.classList.contains('o');
  });
}

function endGame(draw) {
  if (draw) {
    setMessage("It's a Draw!");
  } else {
    setMessage(`${isCircleTurn ? "O's" : "X's"} Wins!`);
  }

  cells.forEach(cell => cell.removeEventListener('click', handleClick));
}

function setMessage(msg) {
  messageEl.innerText = msg;
}
