// Try adding your own moods to this list
const moods = [
  "I'm feeling curious today.",
  "I'm feeling excited today.",
  "I'm feeling productive today.",
  "I'm feeling relaxed today."
];

// Try adding your own colors to this list
const colors = [
  "#3b6ea5",
  "#a53b6e",
  "#6ea53b",
  "#a58a3b",
  "#8a3ba5"
];

const button = document.getElementById("mood-button");
const text = document.getElementById("mood-text");

button.addEventListener("click", () => {
  const randomMood = moods[Math.floor(Math.random() * moods.length)];
  text.textContent = randomMood;

  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  button.style.backgroundColor = randomColor;
});
