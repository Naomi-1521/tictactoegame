const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const startBtn = document.getElementById('startBtn');
const boardSizeInput = document.getElementById('boardSize');

let board = [];
let turn = 'X';
let finished = false;
let SIZE = 10;
const WIN_COUNT = 5; // 5 in a row to win

function createBoard(size){
  board = Array(size).fill(null).map(()=> Array(size).fill(null));
  boardEl.style.gridTemplateColumns = `repeat(${size}, 40px)`;
  renderBoard();
  finished = false;
  turn = 'X';
  statusEl.textContent = `Turn: ${turn}`;
}

function renderBoard(){
  boardEl.innerHTML = '';
  for(let r=0; r<SIZE; r++){
    for(let c=0; c<SIZE; c++){
      const cell = document.createElement('div');
      cell.className = 'cell' + (board[r][c] ? ' taken':'');
      cell.textContent = board[r][c] || '';
      cell.addEventListener('click', ()=> handleClick(r,c));
      boardEl.appendChild(cell);
    }
  }
}

function handleClick(row, col){
  if(finished || board[row][col]) return;
  board[row][col] = turn;

  if(checkWin(row, col, turn)){
    finished = true;
    statusEl.textContent = `${turn} wins!`;
  } else {
    turn = turn === 'X' ? 'O' : 'X';
    statusEl.textContent = `Turn: ${turn}`;
  }
  renderBoard();
}

function checkWin(row, col, player){
  const dirs = [
    [0,1], [1,0], [1,1], [1,-1]
  ];

  for(const [dr,dc] of dirs){
    let count = 1;
    // forward
    for(let i=1;i<WIN_COUNT;i++){
      const r = row + dr*i;
      const c = col + dc*i;
      if(r<0||r>=SIZE||c<0||c>=SIZE) break;
      if(board[r][c] === player) count++;
      else break;
    }
    // backward
    for(let i=1;i<WIN_COUNT;i++){
      const r = row - dr*i;
      const c = col - dc*i;
      if(r<0||r>=SIZE||c<0||c>=SIZE) break;
      if(board[r][c] === player) count++;
      else break;
    }
    if(count >= WIN_COUNT) return true;
  }
  return false;
}

resetBtn.addEventListener('click', ()=> createBoard(SIZE));

startBtn.addEventListener('click', ()=>{
  SIZE = parseInt(boardSizeInput.value) || 10;
  if(SIZE<5) SIZE=5;
  if(SIZE>50) SIZE=50;
  createBoard(SIZE);
});

// start first game
createBoard(SIZE);
