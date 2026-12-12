export function rotate(text, shift) {
  if (!Number.isInteger(shift)) throw new TypeError('Shift must be an integer.');
  const offset = ((shift % 26) + 26) % 26;
  return [...String(text)].map(character => {
    const code = character.codePointAt(0);
    const base = code >= 65 && code <= 90 ? 65 : code >= 97 && code <= 122 ? 97 : null;
    return base === null ? character : String.fromCodePoint(base + (code - base + offset) % 26);
  }).join('');
}
