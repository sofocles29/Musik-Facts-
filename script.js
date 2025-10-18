/* 🎮 VISUAL HERO GAME */
const keys = document.querySelectorAll('.key');
const notesContainer = document.getElementById('notes-container');
const startBtn = document.getElementById('startGame');
const roundDisplay = document.getElementById('round');
const scoreDisplay = document.getElementById('score');
const finalMessage = document.getElementById('final-message');

let score = 0;
let round = 1;
let gameActive = false;

/* Iniciar juego */
startBtn.addEventListener('click', startGame);

function startGame() {
  score = 0;
  round = 1;
  gameActive = true;
  finalMessage.classList.add('hidden');
  removeConfetti();
  scoreDisplay.textContent = 0;
  roundDisplay.textContent = 1;
  startRound();
}

/* Nueva ronda */
function startRound() {
  clearNotes();
  const notes = generateNotes();
  spawnNotes(notes);

  setTimeout(() => {
    if (round < 5) {
      round++;
      roundDisplay.textContent = round;
      startRound();
    } else {
      endGame();
    }
  }, 10000);
}

/* Final del juego */
function endGame() {
  gameActive = false;
  finalMessage.classList.remove('hidden');
  finalMessage.textContent = `🎯 Juego terminado — Puntaje final: ${score}`;

  if (score >= 250) {
    showVictoryEffects();
    finalMessage.textContent += "\n🤘 ¡Eres una leyenda del rock!";
  } else if (score >= 150) {
    finalMessage.textContent += "\n🎶 Buen intento, sigue practicando.";
  } else {
    finalMessage.textContent += "\n😅 ¡Necesitas más ritmo!";
  }
}

/* Generar notas */
function generateNotes() {
  const columns = ['A', 'S', 'D', 'F'];
  const notes = [];

  for (let i = 0; i < 10; i++) {
    notes.push({
      key: columns[Math.floor(Math.random() * columns.length)],
      delay: i * 900 + Math.random() * 400
    });
  }
  return notes;
}

/* Mostrar notas */
function spawnNotes(notes) {
  notes.forEach(note => {
    setTimeout(() => createFallingNote(note.key), note.delay);
  });
}

function createFallingNote(keyLetter) {
  const colIndex = ['A', 'S', 'D', 'F'].indexOf(keyLetter);
  const note = document.createElement('div');
  note.classList.add('note');
  note.style.left = `${15 + colIndex * 105}px`;
  note.dataset.key = keyLetter;
  notesContainer.appendChild(note);
  note.addEventListener('animationend', () => note.remove());
}

function clearNotes() {
  notesContainer.innerHTML = '';
}

/* Teclas */
document.addEventListener('keydown', e => {
  if (!gameActive) return;
  const key = e.key.toUpperCase();
  const matchKey = document.querySelector(`.key[data-key="${key}"]`);
  if (matchKey) {
    matchKey.classList.add('active');
    checkHit(key);
  }
});

document.addEventListener('keyup', e => {
  const key = e.key.toUpperCase();
  const matchKey = document.querySelector(`.key[data-key="${key}"]`);
  if (matchKey) matchKey.classList.remove('active');
});

/* Detección de aciertos */
function checkHit(keyLetter) {
  const notes = document.querySelectorAll('.note');
  notes.forEach(note => {
    const noteRect = note.getBoundingClientRect();
    const hitZone = document.querySelector(`.key[data-key="${keyLetter}"]`).getBoundingClientRect();
    const distance = Math.abs(noteRect.bottom - hitZone.top);

    if (distance < 40 && note.dataset.key === keyLetter) {
      score += 10;
      scoreDisplay.textContent = score;
      createSpark(noteRect.left, noteRect.top);
      note.remove();
    }
  });
}

/* ✨ Efectos visuales */
function createSpark(x, y) {
  const spark = document.createElement('div');
  spark.classList.add('spark');
  spark.style.left = `${x}px`;
  spark.style.top = `${y}px`;
  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 500);
}

function showVictoryEffects() {
  createConfetti();
  createStageLights();
}

function createConfetti() {
  for (let i = 0; i < 100; i++) {
    const confetto = document.createElement('div');
    confetto.classList.add('confetti');
    confetto.style.left = Math.random() * 100 + 'vw';
    confetto.style.animationDelay = Math.random() * 2 + 's';
    confetto.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
    document.body.appendChild(confetto);
    setTimeout(() => confetto.remove(), 5000);
  }
}

function removeConfetti() {
  document.querySelectorAll('.confetti').forEach(c => c.remove());
  document.querySelectorAll('.light-beam').forEach(l => l.remove());
}

function createStageLights() {
  for (let i = 0; i < 6; i++) {
    const light = document.createElement('div');
    light.classList.add('light-beam');
    light.style.left = `${10 + i * 15}%`;
    light.style.animationDelay = `${i * 0.3}s`;
    document.body.appendChild(light);
    setTimeout(() => light.remove(), 4000);
  }
}
