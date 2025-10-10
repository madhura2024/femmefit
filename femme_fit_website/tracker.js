document.getElementById("periodForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const lastPeriod = new Date(document.getElementById("lastPeriod").value);
  const cycleLength = parseInt(document.getElementById("cycleLength").value);
  const periodLength = parseInt(document.getElementById("periodLength").value);

  const nextPeriod = new Date(lastPeriod);
  nextPeriod.setDate(nextPeriod.getDate() + cycleLength);

  // Get selected symptoms
  const selectedSymptoms = Array.from(document.querySelectorAll('input[name="symptom"]:checked'))
    .map(cb => cb.value);

  // Suggestions based on symptoms
  const suggestions = {
    "Cramps": {
      meds: "Ibuprofen, Heat pads",
      foods: "Leafy greens, chamomile tea",
      avoid: "Caffeine, salty foods",
      doctor: "See a gynecologist if pain persists for more than 3 days"
    },
    "Mood Swings": {
      meds: "Omega-3 supplements",
      foods: "Bananas, dark chocolate, nuts",
      avoid: "Sugar, alcohol",
      doctor: "Consider mental health support if it affects daily life"
    },
    "Fatigue": {
      meds: "Iron supplements (if anemic)",
      foods: "Spinach, lentils, whole grains",
      avoid: "Processed foods",
      doctor: "Check iron and vitamin D levels if fatigue is ongoing"
    },
    "Headache": {
      meds: "Paracetamol or ibuprofen",
      foods: "Water-rich fruits, ginger tea",
      avoid: "Caffeine, dairy",
      doctor: "Consult a neurologist if headaches are frequent"
    },
    "Bloating": {
      meds: "Antacids, simethicone",
      foods: "Ginger, yogurt, cucumber",
      avoid: "Carbonated drinks, beans",
      doctor: "Consult if bloating is painful or persistent"
    }
  };

  // Compile results
  let meds = new Set();
  let foods = new Set();
  let avoid = new Set();
  let doctorTips = new Set();

  selectedSymptoms.forEach(symptom => {
    if (suggestions[symptom]) {
      meds.add(suggestions[symptom].meds);
      foods.add(suggestions[symptom].foods);
      avoid.add(suggestions[symptom].avoid);
      doctorTips.add(suggestions[symptom].doctor);
    }
  });

  const resultHTML = `
    <h3>Next Period Date: ${nextPeriod.toDateString()}</h3>
    ${selectedSymptoms.length > 0 ? `
      <p><strong>Selected Symptoms:</strong> ${selectedSymptoms.join(", ")}</p>
      <p><strong>Suggested Medications:</strong> ${Array.from(meds).join(", ")}</p>
      <p><strong>Foods to Eat:</strong> ${Array.from(foods).join(", ")}</p>
      <p><strong>Foods to Avoid:</strong> ${Array.from(avoid).join(", ")}</p>
      <p><strong>Doctor Advice:</strong> ${Array.from(doctorTips).join("<br>")}</p>
    ` : `<p>No symptoms selected. Eat a balanced diet and stay hydrated.</p>`}
  `;

  document.getElementById("trackerResult").innerHTML = resultHTML;
});
