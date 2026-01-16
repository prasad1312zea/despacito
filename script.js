// Load Google Gauge and prepare Chart.js trend chart
google.charts.load('current', { packages: ['gauge'] });

let gaugeChart = null;
let gaugeData = null;
let bmiTrendChart = null;
let lastBmi = 0;

function initCharts() {
  // Initialize Google Gauge
  google.charts.setOnLoadCallback(() => {
    gaugeData = google.visualization.arrayToDataTable([
      ['Label', 'Value'],
      ['BMI', 0]
    ]);

    const options = {
      width: 260,
      height: 180,
      greenFrom: 18.5,
      greenTo: 24.9,
      yellowFrom: 25,
      yellowTo: 30,
      redFrom: 30,
      redTo: 45,
      minorTicks: 5,
      max: 45
    };

    gaugeChart = new google.visualization.Gauge(
      document.getElementById('bmiChart')
    );
    gaugeChart.draw(gaugeData, options);
  });

  // Initialize Chart.js line chart for BMI trend
  const ctx = document.getElementById('bmiTrend').getContext('2d');
  bmiTrendChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: [],
      datasets: [{
        label: 'BMI',
        data: [],
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37,99,235,0.12)',
        fill: true,
        tension: 0.3,
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      animation: { duration: 700 },
      scales: {
        y: { beginAtZero: false, suggestedMin: 10, suggestedMax: 45 }
      }
    }
  });
}

// Start chart initialization once file loads
window.addEventListener('load', () => {
  initCharts();
});

function calculateBMI() {
  try {
    const heightEl = document.getElementById('height');
  const weightEl = document.getElementById('weight');
  const height = parseFloat(heightEl.value);
  const weight = parseFloat(weightEl.value);
  const resultValEl = document.getElementById('bmiValue');
  const resultCatEl = document.getElementById('bmiCategory');
  const dietPlan = document.getElementById('dietPlan');

    // Validation
    if (!height || !weight || height <= 0 || weight <= 0 || isNaN(height) || isNaN(weight)) {
      resultCatEl.textContent = 'Please enter valid positive height and weight.';
      resultCatEl.className = '';
      dietPlan.innerHTML = '';
      return;
    }

  const bmi = +(weight / ((height / 100) ** 2));
  const bmiRounded = +bmi.toFixed(1);

  // Category & diet mapping
  let category = '';
  let cssClass = '';
  let dietItems = [];

    // Determine diet preference
    const dietTypeEl = document.querySelector('input[name="dietType"]:checked');
    const dietType = dietTypeEl ? dietTypeEl.value : 'veg';

  if (bmiRounded < 18.5) {
    category = 'Underweight';
    cssClass = 'under';
    dietItems = dietType === 'veg'
      ? ['Full-fat milk & yogurt', 'Bananas & dried fruits', 'Nuts and seeds', 'Rice & pasta', 'Healthy smoothies']
      : ['Full-fat milk & yogurt', 'Bananas & dried fruits', 'Nuts and seeds', 'Rice & eggs', 'Chicken kebabs (small portions)'];
  } else if (bmiRounded < 25) {
    category = 'Normal';
    cssClass = 'normal';
    dietItems = dietType === 'veg'
      ? ['Whole grains & roti', 'Dal & paneer', 'Fresh vegetables & fruits', 'Healthy fats in moderation', 'Stay hydrated']
      : ['Whole grains & roti', 'Lean fish or chicken', 'Fresh vegetables & fruits', 'Healthy fats in moderation', 'Stay hydrated'];
  } else if (bmiRounded < 30) {
    category = 'Overweight';
    cssClass = 'over';
    dietItems = dietType === 'veg'
      ? ['Oats & high-fiber cereals', 'Large salads & greens', 'Fruits & sprouts', 'Grilled tofu or paneer', 'Limit fried foods']
      : ['Oats & high-fiber cereals', 'Large salads & greens', 'Fruits & sprouts', 'Grilled fish & lean chicken', 'Limit fried foods'];
  } else {
    category = 'Obese';
    cssClass = 'obese';
    dietItems = dietType === 'veg'
      ? ['High-fiber vegetables', 'Whole legumes & pulses', 'Avoid sugary drinks & snacks', 'Portion control', 'Consult a nutritionist']
      : ['High-fiber vegetables', 'Whole legumes & pulses', 'Avoid sugary drinks & snacks', 'Portion control', 'Consult a nutritionist'];
  }

  // Animate BMI number count-up
  animateNumber(lastBmi, bmiRounded, 700, (val) => {
    resultValEl.textContent = val.toFixed(1);
  });
  lastBmi = bmiRounded;

  resultCatEl.textContent = category;
  resultCatEl.className = 'bmi-category ' + cssClass;

  // Update gauge when ready
  if (gaugeData && gaugeChart) {
    gaugeData.setValue(0, 1, Number(bmiRounded));
    gaugeChart.draw(gaugeData);
  }

  // Add to trend chart
  if (bmiTrendChart) {
    const label = new Date().toLocaleTimeString();
    bmiTrendChart.data.labels.push(label);
    bmiTrendChart.data.datasets[0].data.push(bmiRounded);
    // keep last 12 points
    if (bmiTrendChart.data.labels.length > 12) {
      bmiTrendChart.data.labels.shift();
      bmiTrendChart.data.datasets[0].data.shift();
    }
    bmiTrendChart.update();
  }

    // Render animated diet plan
    renderDietPlan(dietItems);
  } catch (err) {
    console.error('calculateBMI error:', err);
    const dietPlan = document.getElementById('dietPlan');
    if (dietPlan) {
      dietPlan.innerHTML = '<div class="plan-title">Error</div><div style="color:#b91c1c">An error occurred while calculating BMI. Check the console for details.</div>';
    }
  }
}

function animateNumber(from, to, duration, onUpdate) {
  const start = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = t<.5 ? 2*t*t : -1 + (4 - 2*t)*t; // simple ease
    const val = from + (to - from) * eased;
    onUpdate(val);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function renderDietPlan(items) {
  const container = document.getElementById('dietPlan');
  container.innerHTML = '<div class="plan-title">Recommended Diet</div><div class="diet-items"></div>';
  const list = container.querySelector('.diet-items');
  items.forEach((it, idx) => {
    const el = document.createElement('div');
    el.className = 'diet-item';
    el.textContent = it;
    list.appendChild(el);
    // staggered pop animation
    setTimeout(() => el.classList.add('bounce'), 80 * idx + 60);
    // Fallback: ensure item becomes visible even if animations are blocked
    setTimeout(() => {
      if (getComputedStyle(el).opacity === '0') {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
    }, 120 * idx + 700);
  });
}

function resetAll() {
  document.getElementById('height').value = '';
  document.getElementById('weight').value = '';
  document.getElementById('bmiValue').textContent = '—';
  document.getElementById('bmiCategory').textContent = '—';
  document.getElementById('dietPlan').innerHTML = '';
  // reset diet toggle to veg
  const vegEl = document.querySelector('input[name="dietType"][value="veg"]');
  if (vegEl) vegEl.checked = true;
}

// Expose calculate for inline onclick compatibility if used elsewhere
window.calculateBMI = calculateBMI;
window.resetAll = resetAll;
