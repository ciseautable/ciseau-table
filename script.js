const phrases = [
  {
    id: 1,
    words: [
      { text: 'Je', type: 'subject' },
      { text: 'mange', type: 'verb' },
      { text: 'une pomme', type: 'complement' }
    ]
  },
  {
    id: 2,
    words: [
      { text: 'Nous', type: 'subject' },
      { text: 'préparons', type: 'verb' },
      { text: 'un sandwich', type: 'complement' }
    ]
  },
  {
    id: 3,
    words: [
      { text: 'Ils', type: 'subject' },
      { text: 'boivent', type: 'verb' },
      { text: 'du jus d’orange', type: 'complement' }
    ]
  },
  {
    id: 4,
    words: [
      { text: 'Tu', type: 'subject' },
      { text: 'choisis', type: 'verb' },
      { text: 'des fraises', type: 'complement' }
    ]
  },
  {
    id: 5,
    words: [
      { text: 'Elle', type: 'subject' },
      { text: 'cuisine', type: 'verb' },
      { text: 'une soupe chaude', type: 'complement' }
    ]
  },
  {
    id: 6,
    words: [
      { text: 'On', type: 'subject' },
      { text: 'partage', type: 'verb' },
      { text: 'un gâteau au chocolat', type: 'complement' }
    ]
  }
];

let currentIndex = 0;
let bankWords = [];
let answerWords = [];

const bankEl = document.getElementById('bank');
const answerEl = document.getElementById('answer');
const statusEl = document.getElementById('status');
const progressEl = document.getElementById('progress');

const checkBtn = document.getElementById('checkBtn');
const resetBtn = document.getElementById('resetBtn');
const nextBtn = document.getElementById('nextBtn');

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function setStatus(message, good = null) {
  statusEl.textContent = message;
  statusEl.className = 'status';
  if (good === true) statusEl.classList.add('good');
  if (good === false) statusEl.classList.add('bad');
}

function renderZone(container, items, isBank) {
  container.innerHTML = '';
  if (!items.length) {
    container.innerHTML = '<span class="tiny">Vide pour le moment.</span>';
    return;
  }

  items.forEach((word, idx) => {
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.dataset.type = word.type;
    chip.textContent = word.text;
    chip.setAttribute('role', 'button');
    chip.setAttribute('aria-label', `${word.text}, ${word.type}`);
    chip.addEventListener('click', () => {
      if (isBank) {
        bankWords.splice(idx, 1);
        answerWords.push(word);
      } else {
        answerWords.splice(idx, 1);
        bankWords.push(word);
      }
      render();
    });
    container.appendChild(chip);
  });
}

function render() {
  renderZone(bankEl, bankWords, true);
  renderZone(answerEl, answerWords, false);
  progressEl.textContent = `Phrase ${currentIndex + 1} sur ${phrases.length}`;
}

function loadPhrase(index) {
  const phrase = phrases[index];
  // duplicate words with unique ids to manage identical tokens
  bankWords = shuffle(phrase.words.map((w, i) => ({ ...w, uid: `${phrase.id}-${i}` })));
  answerWords = [];
  setStatus('Glisse ou touche les mots pour former la phrase.');
  render();
}

function checkAnswer() {
  const target = phrases[currentIndex].words.map(w => w.text).join(' ');
  const proposal = answerWords.map(w => w.text).join(' ');
  if (proposal === target) {
    setStatus('Bravo ! Phrase correcte.', true);
  } else {
    setStatus('Pas encore. Vérifie l’ordre ou les mots manquants.', false);
  }
}

function resetPhrase() {
  loadPhrase(currentIndex);
}

function nextPhrase() {
  currentIndex = (currentIndex + 1) % phrases.length;
  loadPhrase(currentIndex);
}

checkBtn.addEventListener('click', checkAnswer);
resetBtn.addEventListener('click', resetPhrase);
nextBtn.addEventListener('click', nextPhrase);

// Init
loadPhrase(currentIndex);
