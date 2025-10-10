// mood.js content here
const form = document.getElementById("moodForm");
const moodLog = document.getElementById("moodLog");
let moods = [];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const selectedMood = document.getElementById("mood").value;
  moods.push({ mood: selectedMood, date: new Date().toLocaleString() });

  let logHTML = "<h3>Recent Mood Logs:</h3>";
  moods.slice(-5).forEach(entry => {
    logHTML += `<p>${entry.date} - ${entry.mood}</p>`;
  });
  moodLog.innerHTML = logHTML;
});
