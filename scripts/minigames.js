const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlayTitle');
const overlayText = document.getElementById('overlayText');
const minigameContainer = document.getElementById('minigameContainer');
const overlayButton = document.getElementById('overlayButton');

const minigameList = [
  { name: 'Tic-Tac-Toe', description: 'Beat the computer and return to the runner.', constructor: TicTacToeGame },
  { name: 'Color Tiles', description: 'Click the correct color tile before time runs out.', constructor: ColorTilesGame },
  { name: 'Solitaire Sprint', description: 'Pick cards in ascending or descending order to win back your life.', constructor: SolitaireGame },
];

let activeMinigame = null;

function showOverlay(title, text, buttonText) {
  overlayTitle.textContent = title;
  overlayText.textContent = text;
  overlayButton.textContent = buttonText;
  overlayButton.style.display = 'inline-flex';
  overlay.classList.remove('hidden');
}

function hideOverlay() {
  overlay.classList.add('hidden');
  overlayButton.onclick = null;
  minigameContainer.innerHTML = '';
}

function startRandomMinigame() {
  const entry = minigameList[Math.floor(Math.random() * minigameList.length)];
  activeMinigame = new entry.constructor(minigameContainer, finishMinigame);
  showOverlay(`Minigame: ${entry.name}`, entry.description, 'Start Minigame');
  overlayButton.onclick = () => {
    overlayButton.style.display = 'none';
    overlayText.textContent = `Good luck! ${entry.description}`;
    activeMinigame.start();
  };
}

function finishMinigame(success) {
  activeMinigame = null;
  hideOverlay();
  if (typeof onMinigameResult === 'function') {
    onMinigameResult(success);
  }
}
