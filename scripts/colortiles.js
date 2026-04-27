class ColorTilesGame {
  constructor(container, complete) {
    this.container = container;
    this.complete = complete;
    this.targetColor = null;
    this.timer = null;
    this.message = document.createElement('div');
    this.message.className = 'status-line';
    this.grid = document.createElement('div');
    this.grid.className = 'board';
  }

  start() {
    this.container.innerHTML = '';
    this.container.appendChild(this.message);
    this.container.appendChild(this.grid);
    const colors = [
      { name: 'Red', value: '#e53935' },
      { name: 'Green', value: '#43a047' },
      { name: 'Blue', value: '#1e88e5' },
      { name: 'Yellow', value: '#fbc02d' },
    ];
    this.targetColor = colors[Math.floor(Math.random() * colors.length)];
    this.updateMessage(`Click the ${this.targetColor.name} tile within 5 seconds.`);
    this.grid.innerHTML = '';

    colors.sort(() => Math.random() - 0.5).forEach(color => {
      const tile = document.createElement('button');
      tile.className = 'color-button';
      tile.style.background = color.value;
      tile.textContent = color.name;
      tile.addEventListener('click', () => this.handleChoice(color));
      this.grid.appendChild(tile);
    });

    this.timer = setTimeout(() => this.timeout(), 5000);
  }

  handleChoice(color) {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (color.name === this.targetColor.name) {
      this.updateMessage('Correct! You won the minigame.');
      setTimeout(() => this.complete(true), 500);
    } else {
      this.updateMessage('Wrong tile. You lost.');
      setTimeout(() => this.complete(false), 500);
    }
  }

  timeout() {
    this.timer = null;
    this.updateMessage('Time expired. You lost.');
    setTimeout(() => this.complete(false), 500);
  }

  updateMessage(text) {
    this.message.textContent = text;
  }
}
