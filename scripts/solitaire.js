class SolitaireGame {
  constructor(container, complete) {
    this.container = container;
    this.complete = complete;
    this.deck = [];
    this.faceUp = null;
    this.options = [];
    this.moves = 0;
    this.mistakes = 0;
    this.message = document.createElement('div');
    this.message.className = 'status-line';
    this.board = document.createElement('div');
    this.board.className = 'board';
  }

  start() {
    this.container.innerHTML = '';
    this.container.appendChild(this.message);
    this.container.appendChild(this.board);
    this.resetDeck();
    this.render();
  }

  resetDeck() {
    const suits = ['♠', '♥', '♦', '♣'];
    const ranks = [
      { display: 'A', value: 1 },
      { display: '2', value: 2 },
      { display: '3', value: 3 },
      { display: '4', value: 4 },
      { display: '5', value: 5 },
      { display: '6', value: 6 },
      { display: '7', value: 7 },
      { display: '8', value: 8 },
      { display: '9', value: 9 },
      { display: '10', value: 10 },
      { display: 'J', value: 11 },
      { display: 'Q', value: 12 },
      { display: 'K', value: 13 },
    ];
    this.deck = [];
    suits.forEach(suit => {
      ranks.forEach(rank => {
        this.deck.push({ suit, rank: rank.value, label: `${rank.display}${suit}` });
      });
    });
    this.shuffle(this.deck);
    this.faceUp = this.drawCard();
    this.options = [];
    while (this.options.length < 6 && this.deck.length > 0) {
      this.options.push(this.drawCard());
    }
    if (!this.options.some(card => this.isAdjacent(card))) {
      this.resetDeck();
    }
    this.moves = 0;
    this.mistakes = 0;
  }

  shuffle(array) {
    for (let i = array.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  drawCard() {
    return this.deck.pop();
  }

  isAdjacent(card) {
    return Math.abs(card.rank - this.faceUp.rank) === 1;
  }

  render() {
    this.board.innerHTML = '';
    const faceCard = document.createElement('div');
    faceCard.className = 'card-button';
    faceCard.textContent = `Face Up: ${this.faceUp.label}`;
    faceCard.style.background = '#2d3a4f';
    faceCard.style.border = '1px solid rgba(255,255,255,0.14)';
    this.board.appendChild(faceCard);

    this.options.forEach((card, index) => {
      const button = document.createElement('button');
      button.className = 'card-button';
      button.textContent = card.label;
      button.addEventListener('click', () => this.handleSelection(index));
      this.board.appendChild(button);
    });

    this.updateMessage(
      `Pick a card adjacent in rank to ${this.faceUp.label}. Moves: ${this.moves}, Mistakes: ${this.mistakes}/3.`
    );
  }

  handleSelection(index) {
    const selected = this.options[index];
    if (this.isAdjacent(selected)) {
      this.faceUp = selected;
      this.options.splice(index, 1);
      this.moves += 1;
      if (this.moves >= 4) {
        this.complete(true);
        return;
      }
      if (this.deck.length > 0) {
        this.options.push(this.drawCard());
      }
      if (!this.options.some(card => this.isAdjacent(card))) {
        this.complete(false);
        return;
      }
      this.render();
    } else {
      this.mistakes += 1;
      if (this.mistakes >= 3) {
        this.complete(false);
        return;
      }
      this.updateMessage(
        `Wrong card. You have ${3 - this.mistakes} mistakes left.`
      );
    }
  }

  updateMessage(text) {
    this.message.textContent = text;
  }
}
