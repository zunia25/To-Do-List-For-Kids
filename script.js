// Clock with AM/PM
function updateClock() {
  const hourEl = document.getElementById("hour");
  const minuteEl = document.getElementById("minute");
  const ampmEl = document.getElementById("ampm");

  const now = new Date();
  let h = now.getHours();
  const m = now.getMinutes();
  const ampm = h >= 12 ? "PM" : "AM";

  h = h % 12;
  h = h ? h : 12;

  hourEl.textContent = String(h).padStart(2, "0");
  minuteEl.textContent = String(m).padStart(2, "0");
  ampmEl.textContent = ampm;
}
setInterval(updateClock, 1000);
updateClock();

// Chart.js for Statistic
const ctx = document.getElementById('lineChart').getContext('2d');
new Chart(ctx, {
  type: 'line',
  data: {
    labels: ["S", "M", "T", "W", "T", "F", "S"],
    datasets: [{
      label: "Progress",
      data: [40, 55, 35, 65, 45, 60, 38],
      fill: true,
      backgroundColor: "rgba(186,140,99,0.2)",
      borderColor: "#a36a3c",
      tension: 0.4
    }]
  },
  options: {
    plugins: { legend: { display: false }},
    scales: { y: { display: false }}
  }
});
