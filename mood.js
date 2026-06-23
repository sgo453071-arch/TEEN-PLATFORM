// ============================================================
//  MOOD.JS — Mood Check-In Interactive Logic
//  Teen Helpline · Production-Ready · Vanilla JS
// ============================================================

/* ── MOOD CONFIGURATION DATA ─────────────────────────────── */
const MOOD_CONFIG = {
  happy: {
    emoji:   '😊',
    label:   'Happy',
    color:   '#FFD600',
    accent:  'linear-gradient(135deg,#FFD600,#FFAB00)',
    message: "That's wonderful! Keep spreading positivity today! ✨",
    sub:     "You're in a great headspace. Use this energy to tackle something you've been putting off — or simply enjoy the good vibes!",
    suggestions: [
      { icon: '🎯', text: 'Set a goal today' },
      { icon: '📝', text: 'Journal your wins' },
      { icon: '🎵', text: 'Make a happy playlist' },
      { icon: '🤝', text: 'Uplift a friend' },
    ],
    toast:       "🌟 Great energy today! Keep shining!",
    breathing:   false,
  },
  okay: {
    emoji:   '😐',
    label:   'Okay',
    color:   '#66BB6A',
    accent:  'linear-gradient(135deg,#66BB6A,#43A047)',
    message: "It's perfectly okay to have an average day. 🌿",
    sub:     "Not every day needs to be extraordinary. Take things one small step at a time — progress is still progress, no matter how slow.",
    suggestions: [
      { icon: '🚶', text: 'Take a short walk' },
      { icon: '🎧', text: 'Listen to calm music' },
      { icon: '☕', text: 'Make your favourite drink' },
      { icon: '📚', text: 'Read for 10 minutes' },
    ],
    toast:       "💚 One step at a time. You've got this!",
    breathing:   false,
  },
  sad: {
    emoji:   '😔',
    label:   'Sad',
    color:   '#42A5F5',
    accent:  'linear-gradient(135deg,#42A5F5,#1E88E5)',
    message: "You are not alone. We're here for you. 💙",
    sub:     "It's okay to feel sad. Consider talking to someone you trust, or explore our support resources below. Your feelings are valid and you deserve care.",
    suggestions: [
      { icon: '💬', text: 'Talk to a peer mentor' },
      { icon: '📞', text: 'Call a helpline' },
      { icon: '📖', text: 'Read support resources' },
      { icon: '🧘', text: 'Try a guided meditation' },
    ],
    toast:       "💙 You are seen, heard, and loved.",
    breathing:   false,
  },
  stressed: {
    emoji:   '😰',
    label:   'Stressed',
    color:   '#FF7A30',
    accent:  'linear-gradient(135deg,#FF7A30,#E05F1B)',
    message: "Take a deep breath. You've handled hard days before. 🌬️",
    sub:     "Stress is temporary. Try the breathing exercise below to reset your nervous system, or use a focus timer to work through one task at a time.",
    suggestions: [
      { icon: '🌬️', text: 'Breathing Exercise ↓' },
      { icon: '⏱️', text: 'Start Focus Timer' },
      { icon: '✅', text: 'Write a priority list' },
      { icon: '🏃', text: 'Move your body' },
    ],
    toast:       "🧡 Breathe. You can handle this!",
    breathing:   true,
  },
  angry: {
    emoji:   '😡',
    label:   'Angry',
    color:   '#EC407A',
    accent:  'linear-gradient(135deg,#EC407A,#C2185B)',
    message: "Your feelings are valid. Let's channel this energy. 🔥",
    sub:     "It's okay to feel angry — what matters is how we respond. Try stepping away for a few minutes, then express your feelings in a healthy and constructive way.",
    suggestions: [
      { icon: '🚶', text: 'Step away for 5 mins' },
      { icon: '📓', text: 'Write how you feel' },
      { icon: '🏋️', text: 'Do physical activity' },
      { icon: '💬', text: 'Talk to a trusted adult' },
    ],
    toast:       "❤️ Your feelings matter. Breathe first.",
    breathing:   false,
  }
};

// Days of week for history strip
const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

// Encouraging micro-messages shown randomly after selection
const MICRO_MESSAGES = [
  "We're proud of you for checking in! 💛",
  "Awareness is the first step to feeling better. 🌱",
  "Taking care of your mental health is brave. 🦁",
  "You matter more than you know. 💙",
  "Every day you check in is a win. ⭐",
];

/* ── STATE ───────────────────────────────────────────────── */
let currentMood    = null;
let breatheStep    = 0;
let breatheTimer   = null;
let breatheRunning = false;

/* ── INITIALISE ─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', initMoodCheckin);

function initMoodCheckin() {
  renderMoodCards();
  renderWeekHistory();
  restoreSavedMood();
}

/* ── RENDER MOOD CARDS ───────────────────────────────────── */
function renderMoodCards() {
  const grid = document.getElementById('mood-cards-grid');
  if (!grid) return;
  grid.innerHTML = '';

  Object.entries(MOOD_CONFIG).forEach(([moodKey, cfg]) => {
    const card = document.createElement('div');
    card.className  = 'mood-card';
    card.dataset.mood = moodKey;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Select mood: ${cfg.label}`);
    card.setAttribute('tabindex', '0');

    card.innerHTML = `
      <div class="mood-selected-ring">✓</div>
      <span class="mood-emoji" role="img" aria-hidden="true">${cfg.emoji}</span>
      <span class="mood-label">${cfg.label}</span>
      <span class="mood-tap-hint">Tap to select</span>
    `;

    // Click & keyboard handlers
    card.addEventListener('click',    () => selectMood(moodKey));
    card.addEventListener('keydown',  (e) => { if (e.key === 'Enter' || e.key === ' ') selectMood(moodKey); });

    grid.appendChild(card);
  });
}

/* ── SELECT A MOOD ───────────────────────────────────────── */
function selectMood(moodKey) {
  if (currentMood === moodKey) return; // Already selected — no re-trigger
  currentMood = moodKey;

  // Deselect all cards
  document.querySelectorAll('.mood-card').forEach(c => c.classList.remove('selected'));

  // Highlight chosen card
  const chosen = document.querySelector(`.mood-card[data-mood="${moodKey}"]`);
  if (chosen) chosen.classList.add('selected');

  // Save to localStorage with timestamp
  const entry = {
    mood:      moodKey,
    emoji:     MOOD_CONFIG[moodKey].emoji,
    timestamp: new Date().toISOString(),
    day:       DAYS[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1],
  };
  localStorage.setItem('teen_mood_today', JSON.stringify(entry));
  saveMoodHistory(entry);

  // Update response panel
  showResponsePanel(moodKey);

  // Show "Recorded" badge
  showRecordedBadge();

  // Floating toast
  showMoodToast(MOOD_CONFIG[moodKey].toast);

  // Refresh week strip
  renderWeekHistory();

  // Award karma via dashboard integration
  if (typeof awardKarma === 'function') awardKarma(5);
}

/* ── SHOW RESPONSE PANEL ─────────────────────────────────── */
function showResponsePanel(moodKey) {
  const cfg    = MOOD_CONFIG[moodKey];
  const panel  = document.getElementById('mood-response-panel');
  if (!panel) return;

  // Build suggestion chips HTML
  const chipsHtml = cfg.suggestions.map(s => `
    <button class="suggestion-chip" onclick="handleSuggestion('${moodKey}','${s.text}')">
      ${s.icon} ${s.text}
    </button>
  `).join('');

  // Breathing box
  const breathHtml = cfg.breathing ? `
    <div class="breathing-box active" id="breathing-box">
      <div class="breathing-title">🌬️ Guided Breathing Exercise</div>
      <div class="breathing-circle-wrap">
        <div class="breathing-circle" id="breathing-circle" onclick="startBreathing()" title="Click to begin">
          🫁
        </div>
      </div>
      <div class="breathing-instruction" id="breathing-instruction">Tap the circle to begin</div>
      <div class="breathing-progress" id="breathing-progress">
        ${[1,2,3,4].map((_,i) => `<div class="breath-dot" id="breath-dot-${i}"></div>`).join('')}
      </div>
    </div>
  ` : '';

  // Colour the accent bar
  const accentColor = cfg.color;

  panel.innerHTML = `
    <div class="accent-line" style="background:${accentColor};"></div>
    <div class="response-top">
      <div class="response-mood-icon">${cfg.emoji}</div>
      <div class="response-content">
        <div class="response-mood-name">Feeling ${cfg.label}</div>
        <div class="response-message">${cfg.message}</div>
        <div class="response-sub">${cfg.sub}</div>
      </div>
    </div>
    <div class="suggestions-heading">💡 Try These Right Now</div>
    <div class="suggestions-row">${chipsHtml}</div>
    ${breathHtml}
    <div class="mood-cta-row">
      <button class="btn-immediate-support" onclick="scrollToSupport()">
        🆘 Need Immediate Support?
      </button>
      <button class="btn-book-session" onclick="bookSupportSession()">
        📅 Book a Counseling Session
      </button>
    </div>
  `;

  // Animate panel in
  panel.classList.remove('visible');
  void panel.offsetWidth; // force reflow
  panel.style.display = 'block';
  requestAnimationFrame(() => panel.classList.add('visible'));
}

/* ── SUGGESTION CHIP HANDLER ─────────────────────────────── */
function handleSuggestion(moodKey, text) {
  if (text.includes('Breathing Exercise')) {
    const box = document.getElementById('breathing-box');
    if (box) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    startBreathing();
    return;
  }
  if (text.includes('Focus Timer') || text.includes('focus')) {
    // If dashboard has doubt solver / pomodoro, redirect there
    if (typeof switchSection === 'function') switchSection('doubt-solver');
    return;
  }
  if (text.includes('peer mentor') || text.includes('Session')) {
    if (typeof switchSection === 'function') switchSection('booking');
    return;
  }
  if (text.includes('helpline') || text.includes('Helpline')) {
    if (typeof switchSection === 'function') switchSection('directory');
    return;
  }
  // Generic encouragement
  showMoodToast(`🌟 "${text}" — great choice! You got this.`);
}

/* ── BREATHING EXERCISE ──────────────────────────────────── */
function startBreathing() {
  if (breatheRunning) return;
  breatheRunning = true;

  const circle = document.getElementById('breathing-circle');
  const instr  = document.getElementById('breathing-instruction');
  if (!circle || !instr) return;

  const steps = [
    { label: 'Breathe IN…',   cls: 'inhale',  duration: 4000 },
    { label: 'Hold…',         cls: '',         duration: 2000 },
    { label: 'Breathe OUT…',  cls: 'exhale',   duration: 4000 },
    { label: 'Rest…',         cls: '',         duration: 2000 },
  ];

  let stepIdx  = 0;
  let totalRounds = 0;
  const MAX_ROUNDS = 4;

  function runStep() {
    if (totalRounds >= MAX_ROUNDS) {
      instr.textContent = '✓ Great job! You\'ve completed 4 rounds.';
      circle.style.animation = 'none';
      breatheRunning = false;
      // Update dots
      document.querySelectorAll('.breath-dot').forEach(d => d.classList.add('active'));
      setTimeout(() => { document.querySelectorAll('.breath-dot').forEach(d => d.classList.remove('active')); }, 2000);
      return;
    }

    const step = steps[stepIdx];
    instr.textContent = step.label;
    circle.className  = `breathing-circle ${step.cls}`;
    // Force reflow to restart animation
    void circle.offsetWidth;
    circle.className  = `breathing-circle ${step.cls}`;

    // Update dot for round progress
    const dotIdx = Math.floor(totalRounds % MAX_ROUNDS);
    document.querySelectorAll('.breath-dot').forEach((d, i) => {
      d.classList.toggle('active', i < dotIdx);
    });

    stepIdx++;
    if (stepIdx >= steps.length) { stepIdx = 0; totalRounds++; }
    breatheTimer = setTimeout(runStep, step.duration);
  }

  runStep();
}

/* ── RECORDED BADGE ──────────────────────────────────────── */
function showRecordedBadge() {
  const badge = document.getElementById('mood-recorded-badge');
  if (!badge) return;
  badge.classList.add('show');
  badge.innerHTML = '✅ Today\'s Mood Recorded Successfully';
}

/* ── MOOD TOAST ──────────────────────────────────────────── */
function showMoodToast(message) {
  // Remove existing mood toast first
  const existing = document.getElementById('mood-toast-el');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'mood-toast';
  toast.id = 'mood-toast-el';
  toast.innerHTML = `<span>${message}</span>`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 3500);
}

/* ── SUPPORT SCROLL ──────────────────────────────────────── */
function scrollToSupport() {
  // Switch to the directory section in dashboard
  if (typeof switchSection === 'function') {
    switchSection('directory');
  } else {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }
  showMoodToast('📞 Opening Help Hotlines…');
}

function bookSupportSession() {
  if (typeof switchSection === 'function') {
    switchSection('booking');
  }
  showMoodToast('📅 Opening Session Booking…');
}

/* ── WEEK HISTORY ────────────────────────────────────────── */
function saveMoodHistory(entry) {
  let history = getMoodHistory();
  // Replace existing entry for same day if present
  const today = new Date().toLocaleDateString();
  history = history.filter(h => new Date(h.timestamp).toLocaleDateString() !== today);
  history.push(entry);
  // Keep last 7 days
  if (history.length > 7) history = history.slice(-7);
  localStorage.setItem('teen_mood_history', JSON.stringify(history));
}

function getMoodHistory() {
  try { return JSON.parse(localStorage.getItem('teen_mood_history') || '[]'); }
  catch { return []; }
}

function renderWeekHistory() {
  const container = document.getElementById('mood-week-dots');
  if (!container) return;

  const history  = getMoodHistory();
  const today    = new Date();

  container.innerHTML = '';
  // Show last 7 days
  for (let i = 6; i >= 0; i--) {
    const d    = new Date(today);
    d.setDate(today.getDate() - i);
    const dateStr = d.toLocaleDateString();
    const dayName = DAYS[d.getDay() === 0 ? 6 : d.getDay() - 1];
    const found   = history.find(h => new Date(h.timestamp).toLocaleDateString() === dateStr);

    const item = document.createElement('div');
    item.className = 'mood-day-item';
    item.innerHTML = `
      <div class="mood-day-emoji">${found ? found.emoji : '○'}</div>
      <div class="mood-day-label">${dayName}</div>
    `;
    container.appendChild(item);
  }
}

/* ── RESTORE SAVED MOOD ──────────────────────────────────── */
function restoreSavedMood() {
  try {
    const saved = JSON.parse(localStorage.getItem('teen_mood_today'));
    if (!saved) return;

    // Only restore if it's from today
    const today   = new Date().toLocaleDateString();
    const savedDay = new Date(saved.timestamp).toLocaleDateString();
    if (today !== savedDay) {
      localStorage.removeItem('teen_mood_today');
      return;
    }

    // Restore the selected state silently
    currentMood = saved.mood;
    const card  = document.querySelector(`.mood-card[data-mood="${saved.mood}"]`);
    if (card) card.classList.add('selected');
    showResponsePanel(saved.mood);
    showRecordedBadge();

  } catch (_) {}
}
