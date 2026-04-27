class TicTacToeGame {
  constructor(container, complete) {
    this.container = container;
    this.complete = complete;
    this.board = Array(9).fill('');
    this.message = document.createElement('div');
    this.message.className = 'status-line';
    this.boardElement = document.createElement('div');
    this.boardElement.className = 'board';
    this.buttons = [];
  }

  start() {
    this.container.innerHTML = '';
    this.boardElement.innerHTML = '';
    this.container.appendChild(this.message);
    this.container.appendChild(this.boardElement);
    for (let index = 0; index < 9; index += 1) {
      const cell = document.createElement('button');
      cell.className = 'cell';
      cell.textContent = '';
      cell.addEventListener('click', () => this.playerMove(index));
      this.boardElement.appendChild(cell);
      this.buttons[index] = cell;
    }
    this.updateMessage('Your turn: click an empty square.');
  }

  playerMove(index) {
    if (this.board[index] || this.isGameOver) return;
    this.board[index] = 'X';
    this.buttons[index].textContent = 'X';
    if (this.checkWinner('X')) {
      this.complete(true);
      return;
    }
    if (this.board.every(Boolean)) {
      this.complete(false);
      return;
    }
    this.computerMove();
  }

  computerMove() {
    const empties = this.board.map((value, idx) => (value === '' ? idx : -1)).filter(idx => idx !== -1);
    const move = empties[Math.floor(Math.random() * empties.length)];
    this.board[move] = 'O';
    this.buttons[move].textContent = 'O';
    if (this.checkWinner('O')) {
      this.complete(false);
      return;
    }
    if (this.board.every(Boolean)) {
      this.complete(false);
      return;
    }
    this.updateMessage('Good move. Now your turn again.');
  }

  checkWinner(mark) {
    const combos = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    return combos.some(combo => combo.every(index => this.board[index] === mark));
  }

  updateMessage(text) {
    this.message.textContent = text;
  }
}
