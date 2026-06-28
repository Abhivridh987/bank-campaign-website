/**
 * Bank Campaign Intelligence — Interactive Engine
 * Orchestrates cursor glow, canvas particles, single and bulk prediction modules,
 * CSV drag & drop validations, Chart.js telemetry dashboards, and API playground sandbox.
 */

const API_BASE_URL = 'https://bank-campaign-model-server.onrender.com';

document.addEventListener('DOMContentLoaded', () => {
  initCursorGlow();
  initParticleSystem();
  initHeroSimulation();
  initSinglePrediction();
  initBulkPrediction();
  initTelemetryCharts();
  initPlayground();
  
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  

});

/* 1. Cursor Spotlight Glow */
function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;
  window.addEventListener('mousemove', (e) => {
    glow.style.setProperty('--mx', `${e.clientX}px`);
    glow.style.setProperty('--my', `${e.clientY}px`);
  });
}

/* 2. Neural Net Particle Canvas */
function initParticleSystem() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  
  let particles = [];
  const maxParticles = Math.min(80, Math.floor((width * height) / 20000));
  const connectionDist = 130;
  
  class Particle {
    constructor() {
      this.reset();
      this.x = Math.random() * width;
      this.y = Math.random() * height;
    }
    
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.size = Math.random() * 2.2 + 0.8;
      this.color = Math.random() > 0.85 ? 'rgba(59, 130, 246, 0.6)' : 'rgba(255, 255, 255, 0.25)';
    }
    
    update() {
      this.x += this.vx;
      this.y += this.vy;
      
      if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
        this.reset();
      }
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }
  
  function init() {
    particles = [];
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }
  }
  
  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < connectionDist) {
          const alpha = (1 - dist / connectionDist) * 0.14;
          ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    init();
  });
  
  init();
  animate();
}

/* 3. Hero Visual Simulated Dashboard Loop */
function initHeroSimulation() {
  const verdictTxt = document.getElementById('hero-prediction-txt');
  const confidenceTxt = document.getElementById('hero-confidence-txt');
  const gaugeBar = document.getElementById('hero-gauge-circle');
  const latencyVal = document.getElementById('hero-latency-val');
  
  if (!verdictTxt || !confidenceTxt || !gaugeBar) return;
  
  // Array of simulated prediction events
  const simulations = [
    { verdict: "Will Subscribe", confidence: 0.71, latency: "42ms", class: "positive" },
    { verdict: "Will Not Subscribe", confidence: 0.84, latency: "38ms", class: "negative" },
    { verdict: "Will Subscribe", confidence: 0.93, latency: "45ms", class: "positive" },
    { verdict: "Will Not Subscribe", confidence: 0.78, latency: "41ms", class: "negative" }
  ];
  
  let currentIdx = 0;
  
  function runCycle() {
    const sim = simulations[currentIdx];
    
    // Set status styling
    if (sim.class === "positive") {
      verdictTxt.textContent = sim.verdict;
      verdictTxt.style.color = "var(--emerald-primary)";
      verdictTxt.style.textShadow = "0 0 15px var(--emerald-glow)";
      gaugeBar.style.stroke = "var(--emerald-primary)";
      gaugeBar.style.filter = "drop-shadow(0 0 5px var(--emerald-primary))";
    } else {
      verdictTxt.textContent = sim.verdict;
      verdictTxt.style.color = "var(--red-primary)";
      verdictTxt.style.textShadow = "0 0 15px var(--red-glow)";
      gaugeBar.style.stroke = "var(--red-primary)";
      gaugeBar.style.filter = "drop-shadow(0 0 5px var(--red-primary))";
    }
    
    latencyVal.textContent = sim.latency;
    
    // Animate radial gauge
    // Circumference = 2 * PI * r = 2 * 3.14159 * 40 = 251.2
    const circumference = 251.2;
    const offset = circumference - (sim.confidence * circumference);
    gaugeBar.style.strokeDashoffset = offset;
    
    // Count up percentage text
    let currentVal = 0;
    const targetVal = Math.round(sim.confidence * 100);
    const duration = 1200;
    const startTime = performance.now();
    
    function animateText(timestamp) {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Easing out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(eased * targetVal);
      confidenceTxt.textContent = `${val}%`;
      
      if (progress < 1) {
        requestAnimationFrame(animateText);
      } else {
        confidenceTxt.textContent = `${targetVal}%`;
      }
    }
    requestAnimationFrame(animateText);
    
    currentIdx = (currentIdx + 1) % simulations.length;
  }
  
  // Trigger first cycle immediately, then loop
  runCycle();
  setInterval(runCycle, 6000);
}

/* 4. Single Customer Prediction Module */
function initSinglePrediction() {
  const form = document.getElementById('single-predict-form');
  const ageSlider = document.getElementById('age');
  const ageNumber = document.getElementById('age-number');
  const ageLabel = document.getElementById('age-val');
  
  const durationSlider = document.getElementById('duration');
  const durationNumber = document.getElementById('duration-number');
  const durationLabel = document.getElementById('duration-val');
  
  const campaignInput = document.getElementById('campaign');
  const campaignInc = document.getElementById('campaign-inc');
  const campaignDec = document.getElementById('campaign-dec');
  
  const dayInput = document.getElementById('day');
  const dayUp = document.querySelector('.picker-btn.up');
  const dayDown = document.querySelector('.picker-btn.down');
  
  const balanceInput = document.getElementById('balance');
  
  const placeholder = document.getElementById('single-placeholder');
  const actualResult = document.getElementById('single-actual-result');
  const submitBtn = document.getElementById('btn-submit-single');
  
  if (!form) return;
  
  // Sync Age Controls
  function syncAge(val) {
    ageSlider.value = val;
    ageNumber.value = val;
    ageLabel.textContent = val;
  }
  ageSlider.addEventListener('input', (e) => syncAge(e.target.value));
  ageNumber.addEventListener('change', (e) => {
    let val = parseInt(e.target.value);
    if (isNaN(val)) val = 35;
    val = Math.max(18, Math.min(95, val));
    syncAge(val);
  });
  
  // Sync Duration Controls & Format Duration label
  function syncDuration(val) {
    durationSlider.value = val;
    durationNumber.value = val;
    const mins = Math.floor(val / 60);
    const secs = val % 60;
    const formattedSecs = String(secs).padStart(2, '0');
    durationLabel.textContent = `${val}s (${mins}m ${formattedSecs}s)`;
  }
  durationSlider.addEventListener('input', (e) => syncDuration(e.target.value));
  durationNumber.addEventListener('change', (e) => {
    let val = parseInt(e.target.value);
    if (isNaN(val)) val = 300;
    val = Math.max(0, Math.min(3600, val));
    syncDuration(val);
  });
  
  // Campaign Stepper Sync
  campaignInc.addEventListener('click', () => {
    let val = parseInt(campaignInput.value);
    campaignInput.value = val + 1;
  });
  campaignDec.addEventListener('click', () => {
    let val = parseInt(campaignInput.value);
    if (val > 1) campaignInput.value = val - 1;
  });
  
  // Day Picker Sync
  dayUp.addEventListener('click', () => {
    let val = parseInt(dayInput.value);
    if (val < 31) dayInput.value = val + 1;
  });
  dayDown.addEventListener('click', () => {
    let val = parseInt(dayInput.value);
    if (val > 1) dayInput.value = val - 1;
  });
  
  // Account Balance Currency Formatter
  balanceInput.addEventListener('input', (e) => {
    // Remove formatting and letters
    let val = e.target.value.replace(/[^0-9.-]/g, '');
    if (val === '') {
      e.target.value = '';
      return;
    }
    // Allow typing minus sign
    if (val === '-') {
      e.target.value = '-';
      return;
    }
    const parsed = parseFloat(val);
    if (!isNaN(parsed)) {
      e.target.value = parsed.toLocaleString('en-US');
    }
  });
  
  // Submit Form Handler
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Switch to loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Evaluating Parameters...</span><div class="processing-spin" style="width:16px;height:16px;margin:0;border-width:2px;"></div>`;
    
    // Parse form values
    const balanceRaw = balanceInput.value.replace(/,/g, '');
    const balance = parseInt(balanceRaw) || 0;
    
    // Job mapping: admin -> admin.
    let job = document.getElementById('job').value;
    if (job === 'admin') job = 'admin.';
    
    const payload = {
      age: parseInt(document.getElementById('age').value),
      job: job,
      marital: document.getElementById('marital').value,
      education: document.getElementById('education').value,
      default: document.getElementById('default').checked ? 'yes' : 'no',
      balance: balance,
      housing: document.getElementById('housing').checked ? 'yes' : 'no',
      loan: document.getElementById('loan').checked ? 'yes' : 'no',
      contact: document.getElementById('contact').value,
      day: parseInt(document.getElementById('day').value),
      month: document.getElementById('month').value,
      duration: parseInt(document.getElementById('duration').value),
      campaign: parseInt(document.getElementById('campaign').value),
      pdays: parseInt(document.getElementById('pdays').value),
      previous: parseInt(document.getElementById('previous').value),
      poutcome: document.getElementById('poutcome').value
    };
    
    const startTime = performance.now();
    try {
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) {
        throw new Error(`Inference Server Error: ${response.status}`);
      }
      
      const data = await response.json();
      const latency = Math.round(performance.now() - startTime);
      
      // Update UI Result
      placeholder.classList.add('hidden');
      actualResult.classList.remove('hidden');
      
      const isSub = data.prediction === "Will Subscribe";
      const resultCardElement = document.getElementById('single-actual-result');
      
      if (isSub) {
        resultCardElement.className = "glass-container result-card positive";
        document.getElementById('verdict-text').textContent = "Will Subscribe";
      } else {
        resultCardElement.className = "glass-container result-card negative";
        document.getElementById('verdict-text').textContent = "Will Not Subscribe";
      }
      
      document.getElementById('single-latency-display').textContent = `${latency}ms`;
      
      // Confidence Percent
      const confPercent = Math.round(data.confidence * 100);
      document.getElementById('verdict-confidence-percentage').textContent = `${(data.confidence * 100).toFixed(1)}%`;
      document.getElementById('verdict-probability-bar').style.width = `${confPercent}%`;
      
      // Mini Radial
      const miniCircle = document.getElementById('verdict-mini-circle');
      const miniCircumference = 251.2;
      const miniOffset = miniCircumference - (data.confidence * miniCircumference);
      miniCircle.style.strokeDashoffset = miniOffset;
      document.getElementById('verdict-mini-val').textContent = `${confPercent}%`;
      
      // Explanation text builder
      let explanation = "";
      if (isSub) {
        explanation = `AI model scored this profile positively with a confidence of ${(data.confidence * 100).toFixed(1)}%. Primary positive weights are the call duration of ${payload.duration}s and account balance of $${payload.balance.toLocaleString()}. Active housing/personal loans did not penalize the scoring below critical subscription thresholds.`;
      } else {
        explanation = `Outbound scoring indicates this client is highly unlikely to subscribe (Confidence: ${(data.confidence * 100).toFixed(1)}%). Key negative parameters include: call duration below baseline threshold (${payload.duration}s) and active debt portfolios (Housing/Personal loans). High campaign contact counts (${payload.campaign}) may also indicate user fatigue.`;
      }
      document.getElementById('verdict-explanation-txt').textContent = explanation;
      
    } catch (err) {
      alert(`API Inference Call Failed: ${err.message}`);
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Evaluate Customer Profile</span><i data-lucide="zap"></i>`;
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }
  });
}

/* 5. Bulk Customer Prediction (Batch Analysis) */
function initBulkPrediction() {
  // Tab Switching
  const tabs = document.querySelectorAll('.bulk-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const contents = document.querySelectorAll('.bulk-tab-content');
      contents.forEach(c => c.classList.remove('active'));
      document.getElementById(tab.getAttribute('data-tab')).classList.add('active');
    });
  });
  
  // Tab 1: Manual Batch Setup
  const cardsContainer = document.getElementById('bulk-cards-container');
  const btnAddCustomer = document.getElementById('btn-add-customer');
  const btnClearAll = document.getElementById('btn-clear-all-rows');
  const btnPredictAll = document.getElementById('btn-predict-all-rows');
  const resultsPanel = document.getElementById('bulk-manual-results-panel');
  const tableBody = document.getElementById('bulk-manual-tbody');
  
  let customerCount = 0;
  let bulkResultsCached = [];
  
  function addManualCustomerCard(initials = null) {
    customerCount++;
    const cardId = `bulk-card-${customerCount}`;
    
    const cardHTML = `
      <div class="glass-container bulk-customer-card" id="${cardId}">
        <div class="card-header-bar" onclick="toggleBulkCard('${cardId}')">
          <h4>
            <i data-lucide="chevron-down" class="chevron-toggle icon-sm"></i>
            <span class="card-title-text">Customer #${customerCount} (35, Management)</span>
          </h4>
          <div class="card-actions-wrapper" onclick="event.stopPropagation();">
            <button type="button" class="card-action-btn duplicate-btn" title="Duplicate Record" onclick="duplicateBulkCard('${cardId}')">
              <i data-lucide="copy" class="icon-xs"></i>
            </button>
            <button type="button" class="card-action-btn delete-btn" title="Delete Record" onclick="deleteBulkCard('${cardId}')">
              <i data-lucide="trash-2" class="icon-xs"></i>
            </button>
          </div>
        </div>
        
        <div class="card-fields-body">
          <div class="bulk-card-input-wrapper">
            <label>Age</label>
            <input type="number" class="bulk-card-input age-inp" min="18" max="95" value="${initials?.age || 35}" onchange="updateCardTitle('${cardId}')">
          </div>
          <div class="bulk-card-input-wrapper">
            <label>Occupation</label>
            <select class="bulk-card-input job-inp" onchange="updateCardTitle('${cardId}')">
              <option value="management" ${initials?.job === 'management' ? 'selected' : ''}>Management</option>
              <option value="blue-collar" ${initials?.job === 'blue-collar' ? 'selected' : ''}>Blue Collar</option>
              <option value="technician" ${initials?.job === 'technician' ? 'selected' : ''}>Technician</option>
              <option value="admin" ${initials?.job === 'admin' ? 'selected' : ''}>Admin</option>
              <option value="services" ${initials?.job === 'services' ? 'selected' : ''}>Services</option>
              <option value="student" ${initials?.job === 'student' ? 'selected' : ''}>Student</option>
              <option value="retired" ${initials?.job === 'retired' ? 'selected' : ''}>Retired</option>
              <option value="self-employed" ${initials?.job === 'self-employed' ? 'selected' : ''}>Self-Employed</option>
              <option value="entrepreneur" ${initials?.job === 'entrepreneur' ? 'selected' : ''}>Entrepreneur</option>
              <option value="housemaid" ${initials?.job === 'housemaid' ? 'selected' : ''}>Housemaid</option>
              <option value="unemployed" ${initials?.job === 'unemployed' ? 'selected' : ''}>Unemployed</option>
              <option value="unknown" ${initials?.job === 'unknown' ? 'selected' : ''}>Unknown</option>
            </select>
          </div>
          <div class="bulk-card-input-wrapper">
            <label>Marital Status</label>
            <select class="bulk-card-input marital-inp">
              <option value="married" ${initials?.marital === 'married' ? 'selected' : ''}>Married</option>
              <option value="single" ${initials?.marital === 'single' ? 'selected' : ''}>Single</option>
              <option value="divorced" ${initials?.marital === 'divorced' ? 'selected' : ''}>Divorced</option>
            </select>
          </div>
          <div class="bulk-card-input-wrapper">
            <label>Education</label>
            <select class="bulk-card-input education-inp">
              <option value="secondary" ${initials?.education === 'secondary' ? 'selected' : ''}>Secondary</option>
              <option value="primary" ${initials?.education === 'primary' ? 'selected' : ''}>Primary</option>
              <option value="tertiary" ${initials?.education === 'tertiary' ? 'selected' : ''}>Tertiary</option>
              <option value="unknown" ${initials?.education === 'unknown' ? 'selected' : ''}>Unknown</option>
            </select>
          </div>
          <div class="bulk-card-input-wrapper span-full">
            <label>Account Balance ($)</label>
            <input type="number" class="bulk-card-input balance-inp" value="${initials?.balance || 5000}">
          </div>
          <div class="bulk-card-input-wrapper">
            <label>Housing Loan</label>
            <select class="bulk-card-input housing-inp">
              <option value="no" ${initials?.housing === 'no' ? 'selected' : ''}>No</option>
              <option value="yes" ${initials?.housing === 'yes' ? 'selected' : ''}>Yes</option>
            </select>
          </div>
          <div class="bulk-card-input-wrapper">
            <label>Personal Loan</label>
            <select class="bulk-card-input loan-inp">
              <option value="no" ${initials?.loan === 'no' ? 'selected' : ''}>No</option>
              <option value="yes" ${initials?.loan === 'yes' ? 'selected' : ''}>Yes</option>
            </select>
          </div>
          <div class="bulk-card-input-wrapper">
            <label>Call Duration (s)</label>
            <input type="number" class="bulk-card-input duration-inp" value="${initials?.duration || 300}">
          </div>
          <div class="bulk-card-input-wrapper">
            <label>Campaign Contacts</label>
            <input type="number" class="bulk-card-input campaign-inp" min="1" value="${initials?.campaign || 2}">
          </div>
          
          <!-- Exposed structural inputs (previously hidden) to ensure full schema is editable -->
          <div class="bulk-card-input-wrapper">
            <label>Default (Credit Default)</label>
            <select class="bulk-card-input default-inp">
              <option value="no" ${initials?.default === 'no' ? 'selected' : ''}>No</option>
              <option value="yes" ${initials?.default === 'yes' ? 'selected' : ''}>Yes</option>
            </select>
          </div>

          <div class="bulk-card-input-wrapper">
            <label>Contact Method</label>
            <select class="bulk-card-input contact-inp">
              <option value="cellular" ${initials?.contact === 'cellular' ? 'selected' : ''}>Cellular</option>
              <option value="telephone" ${initials?.contact === 'telephone' ? 'selected' : ''}>Telephone</option>
              <option value="unknown" ${initials?.contact === 'unknown' ? 'selected' : ''}>Unknown</option>
            </select>
          </div>

          <div class="bulk-card-input-wrapper">
            <label>Last Contact Day</label>
            <input type="number" class="bulk-card-input day-inp" min="1" max="31" value="${initials?.day || 10}">
          </div>

          <div class="bulk-card-input-wrapper">
            <label>Last Contact Month</label>
            <select class="bulk-card-input month-inp">
              <option value="jan" ${initials?.month === 'jan' ? 'selected' : ''}>Jan</option>
              <option value="feb" ${initials?.month === 'feb' ? 'selected' : ''}>Feb</option>
              <option value="mar" ${initials?.month === 'mar' ? 'selected' : ''}>Mar</option>
              <option value="apr" ${initials?.month === 'apr' ? 'selected' : ''}>Apr</option>
              <option value="may" ${initials?.month === 'may' ? 'selected' : ''}>May</option>
              <option value="jun" ${initials?.month === 'jun' ? 'selected' : ''}>Jun</option>
              <option value="jul" ${initials?.month === 'jul' ? 'selected' : ''}>Jul</option>
              <option value="aug" ${initials?.month === 'aug' ? 'selected' : ''}>Aug</option>
              <option value="sep" ${initials?.month === 'sep' ? 'selected' : ''}>Sep</option>
              <option value="oct" ${initials?.month === 'oct' ? 'selected' : ''}>Oct</option>
              <option value="nov" ${initials?.month === 'nov' ? 'selected' : ''}>Nov</option>
              <option value="dec" ${initials?.month === 'dec' ? 'selected' : ''}>Dec</option>
            </select>
          </div>

          <div class="bulk-card-input-wrapper">
            <label>Days Since Contact (pdays)</label>
            <input type="number" class="bulk-card-input pdays-inp" value="${initials?.pdays ?? -1}">
          </div>

          <div class="bulk-card-input-wrapper">
            <label>Previous Contacts</label>
            <input type="number" class="bulk-card-input previous-inp" min="0" value="${initials?.previous || 0}">
          </div>

          <div class="bulk-card-input-wrapper">
            <label>Previous Outcome</label>
            <select class="bulk-card-input poutcome-inp">
              <option value="unknown" ${initials?.poutcome === 'unknown' ? 'selected' : ''}>Unknown</option>
              <option value="success" ${initials?.poutcome === 'success' ? 'selected' : ''}>Success</option>
              <option value="failure" ${initials?.poutcome === 'failure' ? 'selected' : ''}>Failure</option>
              <option value="other" ${initials?.poutcome === 'other' ? 'selected' : ''}>Other</option>
            </select>
          </div>
        </div>
      </div>
    `;
    
    cardsContainer.insertAdjacentHTML('beforeend', cardHTML);
    updateCardTitle(cardId);
    // Scroll the newly added card into view so the user can interact with its full contents
    const newCard = document.getElementById(cardId);
    if (newCard) {
      setTimeout(() => newCard.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
  
  // Make these global so inline HTML handlers can call them
  window.toggleBulkCard = function(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('collapsed');
    // If expanded, smooth-scroll the card fields into view so all inputs are accessible
    if (!el.classList.contains('collapsed')) {
      const body = el.querySelector('.card-fields-body');
      if (body) {
        // Allow a short timeout so the expand animation/padding takes effect
        setTimeout(() => {
          body.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          // Focus first input for keyboard users
          const firstInput = body.querySelector('input, select, textarea');
          if (firstInput) firstInput.focus({ preventScroll: true });
        }, 120);
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };
  
  window.deleteBulkCard = function(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  };
  
  window.duplicateBulkCard = function(id) {
    const card = document.getElementById(id);
    if (!card) return;
    const vals = {
      age: card.querySelector('.age-inp').value,
      job: card.querySelector('.job-inp').value,
      marital: card.querySelector('.marital-inp').value,
      education: card.querySelector('.education-inp').value,
      balance: card.querySelector('.balance-inp').value,
      housing: card.querySelector('.housing-inp').value,
      loan: card.querySelector('.loan-inp').value,
      duration: card.querySelector('.duration-inp').value,
      campaign: card.querySelector('.campaign-inp').value,
      default: card.querySelector('.default-inp').value,
      contact: card.querySelector('.contact-inp').value,
      day: card.querySelector('.day-inp').value,
      month: card.querySelector('.month-inp').value,
      pdays: card.querySelector('.pdays-inp').value,
      previous: card.querySelector('.previous-inp').value,
      poutcome: card.querySelector('.poutcome-inp').value
    };
    addManualCustomerCard(vals);
  };
  
  window.updateCardTitle = function(id) {
    const card = document.getElementById(id);
    if (!card) return;
    const age = card.querySelector('.age-inp').value;
    const job = card.querySelector('.job-inp').value;
    const idx = id.split('-')[2];
    card.querySelector('.card-title-text').textContent = `Customer #${idx} (Age: ${age}, ${job.charAt(0).toUpperCase() + job.slice(1)})`;
  };
  
  btnAddCustomer.addEventListener('click', () => addManualCustomerCard());
  
  btnClearAll.addEventListener('click', () => {
    cardsContainer.innerHTML = '';
    resultsPanel.classList.add('hidden');
  });
  
  // Seed with 3 default cards
  addManualCustomerCard();
  addManualCustomerCard({ age: 54, job: 'blue-collar', balance: 200, duration: 70, campaign: 6 });
  addManualCustomerCard({ age: 24, job: 'student', balance: 1200, duration: 450, campaign: 1 });
  
  // Predict All Button Click
  btnPredictAll.addEventListener('click', async () => {
    const cards = document.querySelectorAll('.bulk-customer-card');
    if (cards.length === 0) {
      alert("No customer records found to evaluate.");
      return;
    }
    
    btnPredictAll.disabled = true;
    btnPredictAll.innerHTML = `<span>Inference Executing...</span><div class="processing-spin" style="width:14px;height:16px;margin:0;border-width:2px;"></div>`;
    
    // Compile array
    const payloadArray = [];
    cards.forEach(card => {
      let job = card.querySelector('.job-inp').value;
      if (job === 'admin') job = 'admin.';
      
      payloadArray.push({
        age: parseInt(card.querySelector('.age-inp').value) || 35,
        job: job,
        marital: card.querySelector('.marital-inp').value,
        education: card.querySelector('.education-inp').value,
        default: card.querySelector('.default-inp').value,
        balance: parseInt(card.querySelector('.balance-inp').value) || 0,
        housing: card.querySelector('.housing-inp').value,
        loan: card.querySelector('.loan-inp').value,
        contact: card.querySelector('.contact-inp').value,
        day: parseInt(card.querySelector('.day-inp').value) || 10,
        month: card.querySelector('.month-inp').value,
        duration: parseInt(card.querySelector('.duration-inp').value) || 100,
        campaign: parseInt(card.querySelector('.campaign-inp').value) || 1,
        pdays: parseInt(card.querySelector('.pdays-inp').value) || -1,
        previous: parseInt(card.querySelector('.previous-inp').value) || 0,
        poutcome: card.querySelector('.poutcome-inp').value
      });
    });
    
    try {
      const response = await fetch(`${API_BASE_URL}/predict-many`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payloadArray)
      });
      
      if (!response.ok) {
        throw new Error(`Server returned code: ${response.status}`);
      }
      
      const data = await response.json();
      bulkResultsCached = data.results.map((res, index) => ({
        index: index + 1,
        prediction: res.prediction,
        confidence: res.confidence
      }));
      
      renderBulkManualTable();
      resultsPanel.classList.remove('hidden');
      
    } catch (err) {
      alert(`Batch Prediction Failed: ${err.message}`);
    } finally {
      btnPredictAll.disabled = false;
      btnPredictAll.innerHTML = `<i data-lucide="play-circle"></i><span>Run Batch Prediction</span>`;
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }
  });
  
  function renderBulkManualTable() {
    tableBody.innerHTML = '';
    const filter = document.getElementById('bulk-manual-filter').value;
    const query = document.getElementById('bulk-manual-search').value.toLowerCase();
    
    let filtered = bulkResultsCached;
    
    // Filter
    if (filter === 'subscribe') {
      filtered = filtered.filter(item => item.prediction === "Will Subscribe");
    } else if (filter === 'no-subscribe') {
      filtered = filtered.filter(item => item.prediction === "Will Not Subscribe");
    }
    
    // Search
    if (query) {
      filtered = filtered.filter(item => 
        item.prediction.toLowerCase().includes(query) ||
        String(item.index).includes(query)
      );
    }
    
    filtered.forEach(row => {
      const isSub = row.prediction === "Will Subscribe";
      tableBody.innerHTML += `
        <tr>
          <td><strong>Customer #${row.index}</strong></td>
          <td>
            <span class="badge-row-verdict ${isSub ? 'yes' : 'no'}">
              <span class="badge-dot" style="background:${isSub ? 'var(--emerald-primary)' : 'var(--red-primary)'}; box-shadow:none;"></span>
              ${row.prediction}
            </span>
          </td>
          <td><strong>${(row.confidence * 100).toFixed(1)}%</strong></td>
          <td><span style="color:var(--emerald-primary); font-family:var(--font-mono)">200 OK</span></td>
        </tr>
      `;
    });
    
    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:var(--text-muted)">No matching records found.</td></tr>`;
    }
  }
  
  // Search & Filter Listeners
  document.getElementById('bulk-manual-search').addEventListener('input', renderBulkManualTable);
  document.getElementById('bulk-manual-filter').addEventListener('change', renderBulkManualTable);
  
  // Export CSV
  document.getElementById('btn-export-manual-csv').addEventListener('click', () => {
    if (bulkResultsCached.length === 0) return;
    let csvContent = "data:text/csv;charset=utf-8,Customer Index,Prediction,Confidence\n";
    bulkResultsCached.forEach(r => {
      csvContent += `${r.index},"${r.prediction}",${r.confidence}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "manual_batch_scored_results.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
  
  // Tab 2: CSV Upload logic
  const dropZone = document.getElementById('csv-drop-zone');
  const csvFileInput = document.getElementById('csv-file-input');
  const csvTelemetry = document.getElementById('csv-telemetry-panel');
  const csvPreviewPlaceholder = document.getElementById('csv-preview-placeholder');
  const csvPreviewTable = document.getElementById('csv-preview-table');
  const csvCancelBtn = document.getElementById('btn-cancel-csv');
  const csvProcessBtn = document.getElementById('btn-process-csv');
  
  let csvParsedData = [];
  let csvResultsScored = [];
  
  // Drag-Drop Triggers
  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files.length) handleCSVFile(e.dataTransfer.files[0]);
  });
  dropZone.addEventListener('click', () => csvFileInput.click());
  csvFileInput.addEventListener('change', (e) => {
    if (csvFileInput.files.length) handleCSVFile(csvFileInput.files[0]);
  });
  
  function handleCSVFile(file) {
    if (!file.name.endsWith('.csv')) {
      alert("Please upload a valid .csv file.");
      return;
    }
    
    // Parse using PapaParse
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: function(results) {
        csvParsedData = results.data;
        validateCSVData();
      },
      error: function(err) {
        alert("Failed to parse CSV spreadsheet: " + err.message);
      }
    });
  }
  
  function validateCSVData() {
    if (csvParsedData.length === 0) {
      alert("The uploaded CSV spreadsheet has no rows.");
      return;
    }
    
    // Required fields check
    const required = ["age", "job", "marital", "education", "default", "balance", "housing", "loan", "contact", "day", "month", "duration", "campaign", "pdays", "previous", "poutcome"];
    const firstRowKeys = Object.keys(csvParsedData[0]).map(k => k.toLowerCase().trim());
    
    let missingFields = [];
    required.forEach(field => {
      if (!firstRowKeys.includes(field)) {
        missingFields.push(field);
      }
    });
    
    // Populate validation telemetry
    document.getElementById('csv-rows-count').textContent = csvParsedData.length;
    document.getElementById('csv-missing-count').textContent = missingFields.length;
    
    const statusTxt = document.getElementById('csv-status-txt');
    if (missingFields.length > 0) {
      statusTxt.textContent = `Missing Columns`;
      statusTxt.style.color = "var(--red-primary)";
      alert(`Warning: The uploaded CSV is missing columns: [${missingFields.join(", ")}]. Default placeholder values will be used.`);
    } else {
      statusTxt.textContent = `Valid Schema`;
      statusTxt.style.color = "var(--emerald-primary)";
    }
    
    // Hide dropzone triggers, show validation panel
    dropZone.classList.add('hidden');
    csvTelemetry.classList.remove('hidden');
    
    // Build preview table
    renderCSVPreview();
  }
  
  function renderCSVPreview() {
    csvPreviewPlaceholder.classList.add('hidden');
    csvPreviewTable.classList.remove('hidden');
    
    const thead = csvPreviewTable.querySelector('thead');
    const tbody = csvPreviewTable.querySelector('tbody');
    
    thead.innerHTML = '';
    tbody.innerHTML = '';
    
    // Headers
    const headers = Object.keys(csvParsedData[0]);
    let headHTML = '<tr>';
    headers.forEach(h => headHTML += `<th>${h}</th>`);
    headHTML += '</tr>';
    thead.innerHTML = headHTML;
    
    // First 10 rows
    const previewRows = csvParsedData.slice(0, 10);
    previewRows.forEach(row => {
      let rowHTML = '<tr>';
      headers.forEach(h => {
        rowHTML += `<td>${row[h] || ''}</td>`;
      });
      rowHTML += '</tr>';
      tbody.innerHTML += rowHTML;
    });
  }
  
  csvCancelBtn.addEventListener('click', () => {
    resetCSVUploadState();
  });
  
  function resetCSVUploadState() {
    dropZone.classList.remove('hidden');
    csvTelemetry.classList.add('hidden');
    csvPreviewPlaceholder.classList.remove('hidden');
    csvPreviewTable.classList.add('hidden');
    document.getElementById('csv-results-dashboard').classList.add('hidden');
    csvParsedData = [];
    csvResultsScored = [];
    csvFileInput.value = '';
  }
  
  // Execute CSV prediction scoring
  csvProcessBtn.addEventListener('click', async () => {
    const processingPanel = document.getElementById('csv-processing-panel');
    const progressBar = document.getElementById('csv-progress-bar');
    
    processingPanel.classList.remove('hidden');
    progressBar.style.width = '0%';
    
    // Map records to API payload structure
    const payload = csvParsedData.map(row => {
      let job = (row.job || 'management').toLowerCase().trim();
      if (job === 'admin') job = 'admin.';
      
      // Clean account balance (strip currency symbols or commas)
      let rawBalance = String(row.balance || '0').replace(/[^0-9.-]/g, '');
      let balance = parseInt(rawBalance) || 0;
      
      return {
        age: parseInt(row.age) || 35,
        job: job,
        marital: (row.marital || 'married').toLowerCase().trim(),
        education: (row.education || 'secondary').toLowerCase().trim(),
        default: (row.default || 'no').toLowerCase().trim(),
        balance: balance,
        housing: (row.housing || 'no').toLowerCase().trim(),
        loan: (row.loan || 'no').toLowerCase().trim(),
        contact: (row.contact || 'unknown').toLowerCase().trim(),
        day: parseInt(row.day) || 10,
        month: (row.month || 'may').toLowerCase().trim(),
        duration: parseInt(row.duration) || 100,
        campaign: parseInt(row.campaign) || 1,
        pdays: parseInt(row.pdays) || -1,
        previous: parseInt(row.previous) || 0,
        poutcome: (row.poutcome || 'unknown').toLowerCase().trim()
      };
    });
    
    // Simulate loading progress bar
    let progress = 0;
    const progressInterval = setInterval(() => {
      progress += Math.random() * 25;
      progressBar.style.width = `${Math.min(90, progress)}%`;
    }, 200);
    
    try {
      const response = await fetch(`${API_BASE_URL}/predict-many`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) {
        throw new Error(`API Error status: ${response.status}`);
      }
      
      const data = await response.json();
      csvResultsScored = data.results;
      
      clearInterval(progressInterval);
      progressBar.style.width = '100%';
      
      setTimeout(() => {
        processingPanel.classList.add('hidden');
        renderCSVResultsDashboard(payload, csvResultsScored);
      }, 400);
      
    } catch (err) {
      clearInterval(progressInterval);
      processingPanel.classList.add('hidden');
      alert("Failed to execute CSV predictions: " + err.message);
    }
  });
  
  let csvDistChart = null;
  let csvConfChart = null;
  
  function renderCSVResultsDashboard(payload, scored) {
    document.getElementById('csv-results-dashboard').classList.remove('hidden');
    
    const total = scored.length;
    const subs = scored.filter(r => r.prediction === "Will Subscribe").length;
    const avgConf = scored.reduce((acc, curr) => acc + curr.confidence, 0) / total;
    const convRate = total > 0 ? (subs / total) * 100 : 0;
    
    document.getElementById('csv-res-total').textContent = total.toLocaleString();
    document.getElementById('csv-res-subs').textContent = subs.toLocaleString();
    document.getElementById('csv-res-conf').textContent = `${(avgConf * 100).toFixed(1)}%`;
    document.getElementById('csv-res-rate').textContent = `${convRate.toFixed(1)}%`;
    
    // Chart 1: Verdict Distribution
    const ctxDist = document.getElementById('csv-chart-distribution').getContext('2d');
    if (csvDistChart) csvDistChart.destroy();
    
    csvDistChart = new Chart(ctxDist, {
      type: 'doughnut',
      data: {
        labels: ['Will Subscribe', 'Will Not Subscribe'],
        datasets: [{
          data: [subs, total - subs],
          backgroundColor: ['#10b981', '#ef4444'],
          borderColor: ['rgba(5, 5, 5, 0.9)'],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#fff', font: { family: 'Inter', size: 11 } }
          }
        }
      }
    });
    
    // Chart 2: Confidence Histogram Ranges
    const confRanges = { '50-60%': 0, '60-70%': 0, '70-80%': 0, '80-90%': 0, '90-100%': 0 };
    scored.forEach(s => {
      const c = s.confidence;
      if (c >= 0.5 && c < 0.6) confRanges['50-60%']++;
      else if (c >= 0.6 && c < 0.7) confRanges['60-70%']++;
      else if (c >= 0.7 && c < 0.8) confRanges['70-80%']++;
      else if (c >= 0.8 && c < 0.9) confRanges['80-90%']++;
      else if (c >= 0.9 && c <= 1.0) confRanges['90-100%']++;
    });
    
    const ctxConf = document.getElementById('csv-chart-confidence').getContext('2d');
    if (csvConfChart) csvConfChart.destroy();
    
    csvConfChart = new Chart(ctxConf, {
      type: 'bar',
      data: {
        labels: Object.keys(confRanges),
        datasets: [{
          label: 'Customer Predictions Count',
          data: Object.values(confRanges),
          backgroundColor: 'rgba(59, 130, 246, 0.45)',
          borderColor: '#3b82f6',
          borderWidth: 1.5,
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { color: '#a3a3a3' } },
          y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#a3a3a3' } }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  }
  
  // Export Scored CSV Results
  document.getElementById('btn-export-csv-results').addEventListener('click', () => {
    if (csvResultsScored.length === 0) return;
    
    let csvContent = "data:text/csv;charset=utf-8,";
    // Build Headers
    const headers = Object.keys(csvParsedData[0]);
    csvContent += headers.join(",") + ",Prediction,Confidence\n";
    
    csvParsedData.forEach((row, index) => {
      const scoringRow = csvResultsScored[index] || { prediction: "Unknown", confidence: 0 };
      const rowValues = headers.map(h => {
        let val = row[h] ? String(row[h]).replace(/"/g, '""') : '';
        if (val.includes(',')) val = `"${val}"`;
        return val;
      });
      csvContent += rowValues.join(",") + `,"${scoringRow.prediction}",${scoringRow.confidence}\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "scored_bulk_campaign_results.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}

/* 6. Telemetry Analytics Charts */
function initTelemetryCharts() {
  const probCanvas = document.getElementById('chart-probability-trends');
  const rateCanvas = document.getElementById('chart-throughput-rates');
  
  if (!probCanvas || !rateCanvas) return;
  
  // Trend Chart (Line / Area)
  const ctxProb = probCanvas.getContext('2d');
  const gradientBlue = ctxProb.createLinearGradient(0, 0, 0, 300);
  gradientBlue.addColorStop(0, 'rgba(37, 99, 235, 0.4)');
  gradientBlue.addColorStop(1, 'rgba(37, 99, 235, 0)');
  
  new Chart(ctxProb, {
    type: 'line',
    data: {
      labels: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'],
      datasets: [{
        label: 'Subscription rate %',
        data: [22, 28, 26, 35, 30, 28, 32],
        backgroundColor: gradientBlue,
        borderColor: '#3b82f6',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#fff',
        pointHoverRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: { display: false }, ticks: { color: '#a3a3a3', font: { family: 'Space Grotesk' } } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#a3a3a3', font: { family: 'Space Grotesk' } }, min: 0, max: 50 }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
  
  // Throughput (Bar Chart)
  const ctxRate = rateCanvas.getContext('2d');
  new Chart(ctxRate, {
    type: 'bar',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'API requests (thousands)',
        data: [120, 150, 180, 220, 190, 80, 95],
        backgroundColor: 'rgba(124, 58, 237, 0.45)',
        borderColor: '#8b5cf6',
        borderWidth: 1.5,
        borderRadius: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: { display: false }, ticks: { color: '#a3a3a3', font: { family: 'Space Grotesk' } } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#a3a3a3', font: { family: 'Space Grotesk' } } }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

/* 7. API Playground sandbox Console */
function initPlayground() {
  const reqNavBtns = document.querySelectorAll('.api-endpoint-btn');
  const reqEditor = document.getElementById('playground-request-editor');
  const executeBtn = document.getElementById('btn-execute-api');
  const resViewer = document.getElementById('playground-response-viewer');
  const statusPill = document.getElementById('playground-status-pill');
  const statusVal = document.getElementById('playground-status-val');
  const latencyVal = document.getElementById('playground-latency-val');
  const btnCopyReq = document.getElementById('btn-copy-req-json');
  
  if (!reqEditor) return;
  
  // Default Playground Templates
  const templates = {
    'get-root': {
      method: 'GET',
      path: '/',
      body: ''
    },
    'post-predict': {
      method: 'POST',
      path: '/predict',
      body: {
        "age": 35,
        "job": "management",
        "marital": "married",
        "education": "primary",
        "default": "no",
        "balance": 5000,
        "housing": "no",
        "loan": "no",
        "contact": "cellular",
        "day": 10,
        "month": "may",
        "duration": 300,
        "campaign": 2,
        "pdays": -1,
        "previous": 0,
        "poutcome": "unknown"
      }
    },
    'post-predict-many': {
      method: 'POST',
      path: '/predict-many',
      body: [
        {
          "age": 35,
          "job": "management",
          "marital": "married",
          "education": "primary",
          "default": "no",
          "balance": 5000,
          "housing": "no",
          "loan": "no",
          "contact": "cellular",
          "day": 10,
          "month": "may",
          "duration": 300,
          "campaign": 2,
          "pdays": -1,
          "previous": 0,
          "poutcome": "unknown"
        },
        {
          "age": 54,
          "job": "blue-collar",
          "marital": "married",
          "education": "primary",
          "default": "yes",
          "balance": 200,
          "housing": "yes",
          "loan": "yes",
          "contact": "telephone",
          "day": 28,
          "month": "nov",
          "duration": 70,
          "campaign": 6,
          "pdays": 180,
          "previous": 4,
          "poutcome": "failure"
        }
      ]
    }
  };
  
  let activeEndpointKey = 'get-root';
  
  function applyTemplate(key) {
    activeEndpointKey = key;
    const template = templates[key];
    if (template.method === 'GET') {
      reqEditor.value = `// GET request has no JSON body parameters.\n// Click Send Request to ping root API validation.`;
      reqEditor.disabled = true;
    } else {
      reqEditor.value = JSON.stringify(template.body, null, 2);
      reqEditor.disabled = false;
    }
  }
  
  // Endpoint Navigation Click Handler
  reqNavBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      reqNavBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyTemplate(btn.getAttribute('data-endpoint'));
    });
  });
  
  // Initialize Default IDE Editor State
  applyTemplate('get-root');
  
  // Execute Call button
  executeBtn.addEventListener('click', async () => {
    executeBtn.disabled = true;
    executeBtn.innerHTML = `<span>Connecting...</span><div class="processing-spin" style="width:14px;height:16px;margin:0;border-width:2px;"></div>`;
    resViewer.innerHTML = `<div class="response-placeholder"><div class="processing-spin"></div><p>Scoring engine executing payload...</p></div>`;
    statusPill.classList.add('hidden');
    
    const ep = templates[activeEndpointKey];
    let fetchOptions = {
      method: ep.method,
      headers: { 'Accept': 'application/json' }
    };
    
    if (ep.method === 'POST') {
      try {
        const bodyObj = JSON.parse(reqEditor.value);
        fetchOptions.headers['Content-Type'] = 'application/json';
        fetchOptions.body = JSON.stringify(bodyObj);
      } catch (err) {
        resViewer.innerHTML = `<span style="color:var(--red-primary)">JSON Parsing Error: ${err.message}</span>`;
        executeBtn.disabled = false;
        executeBtn.innerHTML = `<span>Send Request</span><i data-lucide="send"></i>`;
        if (typeof lucide !== 'undefined') lucide.createIcons();
        return;
      }
    }
    
    const startTime = performance.now();
    try {
      const response = await fetch(`${API_BASE_URL}${ep.path}`, fetchOptions);
      const latency = Math.round(performance.now() - startTime);
      
      const data = await response.json();
      
      // Update response info panel
      statusPill.classList.remove('hidden');
      statusVal.textContent = `${response.status} ${response.statusText}`;
      if (response.ok) {
        statusVal.style.color = "var(--emerald-primary)";
        statusVal.style.borderColor = "rgba(16, 185, 129, 0.2)";
        statusVal.style.background = "rgba(16, 185, 129, 0.08)";
      } else {
        statusVal.style.color = "var(--red-primary)";
        statusVal.style.borderColor = "rgba(239, 68, 68, 0.2)";
        statusVal.style.background = "rgba(239, 68, 68, 0.08)";
      }
      latencyVal.textContent = `${latency}ms`;
      
      // Highlight and format json output
      const jsonStr = JSON.stringify(data, null, 2);
      resViewer.innerHTML = highlightJSON(jsonStr);
      
    } catch (err) {
      statusPill.classList.remove('hidden');
      statusVal.textContent = "Error";
      statusVal.style.color = "var(--red-primary)";
      latencyVal.textContent = "-";
      resViewer.innerHTML = `<span style="color:var(--red-primary)">API Request Failed: ${err.message}</span>`;
    } finally {
      executeBtn.disabled = false;
      executeBtn.innerHTML = `<span>Send Request</span><i data-lucide="send"></i>`;
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }
  });
  
  // Syntax highlighter for JSON preview logs
  function highlightJSON(json) {
    json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g, function (match) {
      let cls = 'json-number';
      if (/^"/.test(match)) {
        if (/:$/.test(match)) {
          cls = 'json-key';
        } else {
          cls = 'json-string';
        }
      } else if (/true|false/.test(match)) {
        cls = 'json-boolean';
      } else if (/null/.test(match)) {
        cls = 'json-null';
      }
      return '<span class="' + cls + '">' + match + '</span>';
    });
  }
  
  // Copy request body payload button
  btnCopyReq.addEventListener('click', () => {
    navigator.clipboard.writeText(reqEditor.value).then(() => {
      const originalHTML = btnCopyReq.innerHTML;
      btnCopyReq.innerHTML = `<i data-lucide="check" class="icon-xs" style="color:var(--emerald-primary)"></i><span style="color:var(--emerald-primary)">Copied!</span>`;
      if (typeof lucide !== 'undefined') lucide.createIcons();
      setTimeout(() => {
        btnCopyReq.innerHTML = originalHTML;
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }, 2000);
    });
  });
}
