// query.js
document.getElementById("queryForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const query = document.getElementById("query").value.toLowerCase();
  let output = "";

  if (query.includes("cramps")) {
    output = `
      <p><strong>Medications:</strong> Ibuprofen, Naproxen</p>
      <p><strong>Foods to eat:</strong> Salmon, bananas, dark chocolate</p>
      <p><strong>Doctors:</strong> Dr. Neha Sharma (Gynecologist)</p>
    `;
  } else if (query.includes("pms")) {
    output = `
      <p><strong>Medications:</strong> Calcium, Vitamin B6</p>
      <p><strong>Foods to eat:</strong> Whole grains, lean proteins</p>
      <p><strong>Doctors:</strong> Dr. Priya Singh (Endocrinologist)</p>
    `;
  } else if (query.includes("acne")) {
    output = `
      <p><strong>Medications:</strong> Benzoyl peroxide, Salicylic acid</p>
      <p><strong>Foods to eat:</strong> Leafy greens, berries, zinc-rich foods</p>
      <p><strong>Doctors:</strong> Dr. Kavita Das (Dermatologist)</p>
    `;
  } else if (query.includes("fatigue")) {
    output = `
      <p><strong>Medications:</strong> Iron supplements, Multivitamins</p>
      <p><strong>Foods to eat:</strong> Nuts, whole grains, green vegetables</p>
      <p><strong>Doctors:</strong> Dr. Arjun Mehta (General Physician)</p>
    `;
  } else {
    output = "<p>No data available. Please try asking another query.</p>";
  }

  document.getElementById("queryOutput").innerHTML = output;
});
