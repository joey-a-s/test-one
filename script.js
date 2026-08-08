// Try adding your own moods to this list
const moods = [
  "I'm feeling curious today.",
  "I'm feeling excited today.",
  "I'm feeling productive today.",
  "I'm feeling relaxed today."
];

const button = document.getElementById("mood-button");
const text = document.getElementById("mood-text");

button.addEventListener("click", () => {
  const randomMood = moods[Math.floor(Math.random() * moods.length)];
  text.textContent = randomMood;
});
