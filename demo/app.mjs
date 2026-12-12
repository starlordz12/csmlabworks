import { rotate } from './cipher.mjs';
const encoded = 'REVHUYH';
const slider = document.getElementById('shift');
const output = document.getElementById('decoded');
const amount = document.getElementById('amount');
const alphabet = document.getElementById('alphabet');
const result = document.getElementById('result');
function update() {
  const shift = Number(slider.value);
  amount.textContent = String(shift);
  output.textContent = rotate(encoded,-shift);
  alphabet.textContent = rotate('ABCDEFGHIJKLMNOPQRSTUVWXYZ',-shift);
  result.textContent = 'Compare the output with the clue. Does the same rule explain every letter?';
}
slider.addEventListener('input', update);
document.getElementById('check').addEventListener('click', () => {
  result.textContent = Number(slider.value) === 3
    ? 'You found it: OBSERVE. Every letter moves backward three places. Re-encoding the word with +3 returns REVHUYH.'
    : 'Not quite. Look for a word that fits the clue, then check that one consistent shift explains all seven letters.';
});
update();
