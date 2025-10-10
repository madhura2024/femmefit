// calendar.js content here
document.addEventListener("DOMContentLoaded", () => {
    const calendar = document.getElementById("calendar");
    let html = "<h3>This Month</h3><ul>";
  
    for (let i = 1; i <= 30; i++) {
      const isPeriodDay = i >= 12 && i <= 16;
      html += `<li style="color: ${isPeriodDay ? 'red' : 'black'}">${i}</li>`;
    }
  
    html += "</ul>";
    calendar.innerHTML = html;
  });
  