let studyData = JSON.parse(localStorage.getItem("studyData")) || [];

function addStudy() {
  const topic = document.getElementById("topic").value;
  const minutes = parseInt(document.getElementById("minutes").value);

  if (!topic || !minutes) return alert("Enter all fields");

  const today = new Date();

  const session = {
    topic,
    minutes,
    date: today.toISOString().split("T")[0],
    day4: addDays(today, 4),
    day7: addDays(today, 7)
  };

  studyData.push(session);
  localStorage.setItem("studyData", JSON.stringify(studyData));

  document.getElementById("topic").value = "";
  document.getElementById("minutes").value = "";

  showReminders();
  drawChart();
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result.toISOString().split("T")[0];
}

function showReminders() {
  const list = document.getElementById("reminders");
  list.innerHTML = "";

  const today = new Date().toISOString().split("T")[0];

  studyData.forEach(s => {
    if (s.day4 === today) {
      list.innerHTML += `<li>📌 Revise ${s.topic} (4-day rule)</li>`;
    }
    if (s.day7 === today) {
      list.innerHTML += `<li>📌 Revise ${s.topic} (7-day rule)</li>`;
    }
  });

  if (!list.innerHTML) {
    list.innerHTML = "<li>No revisions today 🎉</li>";
  }
}

function drawChart() {
  const ctx = document.getElementById("studyChart").getContext("2d");

  const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const totals = [0,0,0,0,0,0,0];

  studyData.forEach(s => {
    const d = new Date(s.date).getDay();
    totals[d] += s.minutes;
  });

  if (window.chart) window.chart.destroy();

  window.chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: days,
      datasets: [{
        label: "Minutes Studied",
        data: totals
      }]
    }
  });
}

showReminders();
drawChart();