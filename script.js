// DOM elements
const button = document.getElementById("btn");
const spellEl = document.getElementById("spell");

// spell data
const prefixes = ["Arcane", "Shadow", "Flame", "Frost", "Storm", "Void"];
const actions = ["Blast", "Shield", "Whisper", "Surge", "Bind", "Strike"];
const suffixes = ["of Eternity", "of the Ancients", "of Doom", "of Light", "of Chaos", "of the Abyss"];

// generate spell
function generateSpell() {
  const prefix = random(prefixes);
  const action = random(actions);
  const suffix = random(suffixes);

  return `${prefix} ${action} ${suffix}`;
}

// helper function (cleaner code)
function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// event
button.addEventListener("click", () => {
  spellEl.textContent = generateSpell();
});