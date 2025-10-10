document.addEventListener("DOMContentLoaded", () => {
    const nextPeriodElement = document.getElementById("nextPeriod");
    const daysLeft = Math.floor(Math.random() * 15) + 10;
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + daysLeft);
    nextPeriodElement.textContent = nextDate.toDateString();
  
    const ctx = document.getElementById("moodChart").getContext("2d");
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Happy', 'Sad', 'Irritated', 'Energetic'],
        datasets: [{
          label: 'Mood Frequency',
          data: [5, 3, 2, 4],
          backgroundColor: ['#ffb3c6', '#a9a9a9', '#ff8fab', '#b3e5fc']
        }]
      }
    });
  });
  