// Character sets
const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const NUMS  = '0123456789';
const SYMS  = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// Grab DOM elements
const display       = document.getElementById('pw-display');
const copyBtn       = document.getElementById('copy-btn');
const lenSlider     = document.getElementById('len-slider');
const lenVal        = document.getElementById('len-val');
const genBtn        = document.getElementById('gen-btn');
const strengthLabel = document.getElementById('strength-label');
const bars          = [1, 2, 3, 4].map(i => document.getElementById('b' + i));

// Update length display as slider moves
lenSlider.addEventListener('input', () => {
  lenVal.textContent = lenSlider.value;
});

// Pick a random character from a string
function randomChar(str) {
  return str[Math.floor(Math.random() * str.length)];
}

// Generate the password
function generate() {
  const useUpper = document.getElementById('opt-upper').checked;
  const useLower = document.getElementById('opt-lower').checked;
  const useNum   = document.getElementById('opt-num').checked;
  const useSym   = document.getElementById('opt-sym').checked;
  const length   = parseInt(lenSlider.value);

  // Build pool and guarantee at least one of each selected type
  let pool = '';
  let guaranteed = [];

  if (useUpper) { pool += UPPER; guaranteed.push(randomChar(UPPER)); }
  if (useLower) { pool += LOWER; guaranteed.push(randomChar(LOWER)); }
  if (useNum)   { pool += NUMS;  guaranteed.push(randomChar(NUMS)); }
  if (useSym)   { pool += SYMS;  guaranteed.push(randomChar(SYMS)); }

  if (!pool) {
    display.textContent = 'Enable at least one option';
    updateStrength(0);
    return;
  }

 
  let pw = [...guaranteed];
  while (pw.length < length) {
    pw.push(randomChar(pool));
  }

  pw = pw.sort(() => Math.random() - 0.5).join('');

  display.textContent = pw;
  updateStrength(scorePassword(length, [useUpper, useLower, useNum, useSym]));
}


function scorePassword(length, types) {
  let score = 0;
  if (length >= 10) score++;
  if (length >= 16) score++;
  const typeCount = types.filter(Boolean).length;
  if (typeCount >= 2) score++;
  if (typeCount >= 3) score++;
  return Math.min(score, 4);
}

function updateStrength(score) {
  const levels = ['', 'weak', 'fair', 'good', 'strong'];
  const labels = ['—', 'Weak', 'Fair', 'Good', 'Strong'];

  bars.forEach((bar, i) => {
    bar.className = 'bar ' + (i < score ? levels[score] : '');
  });

  strengthLabel.textContent = labels[score];
}

// Copy to clipboard
copyBtn.addEventListener('click', () => {
  const pw = display.textContent;
  if (!pw || pw === 'Click generate to start' || pw.includes('Enable')) return;

  navigator.clipboard.writeText(pw).then(() => {
    copyBtn.classList.add('copied');
    copyBtn.textContent = '✅';
    setTimeout(() => {
      copyBtn.classList.remove('copied');
      copyBtn.textContent = '📋';
    }, 1500);
  });
});

// Wire up the generate button
genBtn.addEventListener('click', generate);

// Generate one on page load
generate();