let history = [];
let chart;

function calculateBMI() {
  let name = document.getElementById("name").value;
  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value) / 100; // convert cm to m
  let gender = document.querySelector('input[name="gender"]:checked').value;

  if (!name || isNaN(weight) || isNaN(height)) {
    alert("Please enter all details!");
    return;
  }

  let bmi = (weight / (height * height)).toFixed(2);
  let category = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "blue";
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = "Normal";
    color = "green";
  } else if (bmi >= 25 && bmi < 29.9) {
    category = "Overweight";
    color = "orange";
  } else {
    category = "Obese";
    color = "red";
  }

  document.getElementById("result").innerHTML = 
    `${name} (${gender}) → <span style="color:${color}">BMI: ${bmi} (${category})</span>`;

  // Add to history (keep last 10)
  history.unshift({ name, gender, bmi, category });
  if (history.length > 10) history.pop();

  displayHistory();
  updateChart();
}

function displayHistory() {
  let historyList = document.getElementById("history");
  historyList.innerHTML = "";
  history.forEach(entry => {
    let li = document.createElement("li");
    li.textContent = `${entry.name} (${entry.gender}) → BMI: ${entry.bmi} (${entry.category})`;
    historyList.appendChild(li);
  });
}

function updateChart() {
  let ctx = document.getElementById("bmiChart").getContext("2d");

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: history.map((entry, index) => `#${history.length - index}`),
      datasets: [{
        label: "BMI Value",
        data: history.map(entry => entry.bmi),
        borderColor: "#0984e3",
        backgroundColor: "rgba(9,132,227,0.3)",
        tension: 0.3,
        fill: true,
        pointBackgroundColor: history.map(entry => {
          if (entry.bmi < 18.5) return "blue";
          if (entry.bmi < 24.9) return "green";
          if (entry.bmi < 29.9) return "orange";
          return "red";
        })
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          suggestedMax: 40
        }
      }
    }
  });
}
