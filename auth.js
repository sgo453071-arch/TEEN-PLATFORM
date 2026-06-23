// ============================================================
//  AUTH.JS — TeenSphere Authentication System
//  Vanilla JS · localStorage · Production-Ready
// ============================================================

/* ── CONSTANTS & CONFIG ──────────────────────────────────── */

const AVATARS = ['🦊','🐼','🦉','🐨','🦋','🐺','🦁','🐸','🦄','🐙','🦩','🐧'];

const ACHIEVEMENTS = {
  first_login:   { icon: '🏆', label: 'First Login',        desc: 'Welcome to TeenSphere!' },
  mood_streak_7: { icon: '🔥', label: '7-Day Mood Streak',  desc: 'Checked in 7 days in a row!' },
  positive_mind: { icon: '☀️', label: 'Positive Mindset',   desc: 'Logged Happy 5+ times' },
  comm_helper:   { icon: '🤝', label: 'Community Helper',   desc: 'Active member of TeenSphere' },
  explorer:      { icon: '🚀', label: 'Explorer',           desc: 'Visited all sections' },
};

const DAILY_QUOTES = [
  "Believe in yourself and all that you are. You are stronger than you think. 💪",
  "Every day is a new chance to grow a little more. 🌱",
  "You don't have to be perfect to be amazing. ✨",
  "Your feelings are valid. You are not alone. 💙",
  "Small steps every day lead to big changes. 🐾",
  "Be the energy you want to attract today. 🌟",
  "You've survived 100% of your hard days so far. Keep going. 🧡",
  "Progress, not perfection — that's the goal. 🎯",
  "It's okay to rest. Rest is part of progress. 🌙",
  "Your uniqueness is your superpower. 🦄",
  "Kindness to yourself is the first step. 💛",
  "Today is a great day to try something new. 🎨",
];

const MASCOT_MESSAGES = {
  signup: [
    "Fill in your details 📝 I'll keep your info safe!",
    "Pick an avatar that feels like you! 😊",
    "Almost there! You're doing great! 🌟",
    "A strong password keeps you safe! 🔐",
  ],
  login: [
    "Welcome back! 🎉 I missed you! Let's get in.",
    "Enter your secret key to continue! 🔑",
    "You've got this! 💪",
  ],
};

/* ── STATE ───────────────────────────────────────────────── */
let selectedAvatar = AVATARS[0];
let currentScreen  = 'welcome';
let confettiAnim   = null;

/* ── INIT ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderAvatarGrid();
  checkAutoLogin();
  setupPasswordStrength();
  setupInputListeners();
  rotateMascotMessage();
});

/* ── THEME ────────────────────────────────────────────────── */
function initTheme() {
  const saved = localStorage.getItem('ts_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  document.getElementById('theme-toggle').textContent = saved === 'dark' ? '🌙' : '☀️';
}

document.getElementById('theme-toggle').addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('ts_theme', next);
  document.getElementById('theme-toggle').textContent = next === 'dark' ? '🌙' : '☀️';
});

/* ── AVATAR GRID ──────────────────────────────────────────── */
function renderAvatarGrid() {
  const grid = document.getElementById('avatar-grid');
  if (!grid) return;
  grid.innerHTML = '';
  AVATARS.forEach((av, i) => {
    const btn = document.createElement('button');
    btn.type      = 'button';
    btn.className = `avatar-option${i === 0 ? ' selected' : ''}`;
    btn.textContent = av;
    btn.setAttribute('aria-label', `Select avatar ${av}`);
    btn.addEventListener('click', () => {
      document.querySelectorAll('.avatar-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedAvatar = av;
      // Update signup bubble
      updateBubble('signup-bubble', `Nice choice, ${av}! Now fill in your details!`);
    });
    grid.appendChild(btn);
  });
}

/* ── SCREEN SWITCHING ─────────────────────────────────────── */
function showScreen(screenId) {
  const screens = document.querySelectorAll('.auth-screen');
  screens.forEach(s => s.classList.add('hidden'));
  const target = document.getElementById(`screen-${screenId}`);
  if (target) {
    target.classList.remove('hidden');
    currentScreen = screenId;
    // Trigger animation reset
    target.style.animation = 'none';
    void target.offsetWidth;
    target.style.animation = '';
  }
  // Clear previous errors
  clearErrors();
}

/* ── AUTO-LOGIN CHECK ─────────────────────────────────────── */
function checkAutoLogin() {
  try {
    const session = JSON.parse(localStorage.getItem('ts_session') || '{}');
    if (session.loggedIn && session.rememberMe) {
      const user = getUser(session.name);
      if (user) {
        // Update last login silently
        user.lastLogin = new Date().toISOString();
        saveUserData(user);
        goToDashboard();
      }
    }
  } catch (_) {}
}

/* ── SIMPLE HASH (Demo-safe, not cryptographic) ───────────── */
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash.toString(36);
}

/* ── USER CRUD ────────────────────────────────────────────── */
function getAllUsers() {
  try { return JSON.parse(localStorage.getItem('ts_users') || '[]'); }
  catch { return []; }
}

function getUser(name) {
  const users = getAllUsers();
  return users.find(u => u.name.toLowerCase() === name.toLowerCase()) || null;
}

function saveUserData(updatedUser) {
  const users = getAllUsers();
  const idx   = users.findIndex(u => u.name.toLowerCase() === updatedUser.name.toLowerCase());
  if (idx >= 0) users[idx] = updatedUser;
  else users.push(updatedUser);
  localStorage.setItem('ts_users', JSON.stringify(users));
}

function saveSession(name, rememberMe = false) {
  localStorage.setItem('ts_session', JSON.stringify({
    loggedIn:   true,
    name:       name,
    rememberMe: rememberMe,
    loginTime:  new Date().toISOString(),
  }));
}

function logout() {
  const session = JSON.parse(localStorage.getItem('ts_session') || '{}');
  // Don't wipe user data, just clear the session
  localStorage.setItem('ts_session', JSON.stringify({ loggedIn: false }));
  window.location.href = 'auth.html';
}

// ── SIGNUP HANDLER ───────────────────────────────────────── //
function handleSignup(e) {
  e.preventDefault();
  clearErrors();

  const name     = document.getElementById('su-name').value.trim();
  const age      = parseInt(document.getElementById('su-age').value);
  const password = document.getElementById('su-password').value;
  const confirm  = document.getElementById('su-confirm').value;

  let valid = true;

  if (!name || name.length < 2) {
    showError('err-su-name', 'Please enter your full name (at least 2 characters)');
    shakeField('su-name'); valid = false;
  }
  if (isNaN(age) || age < 12 || age > 19) {
    showError('err-su-age', 'Age must be between 12 and 19 years');
    shakeField('su-age'); valid = false;
  }
  if (!password || password.length < 6) {
    showError('err-su-pw', 'Secret key must be at least 6 characters');
    shakeField('su-password'); valid = false;
  }
  if (password !== confirm) {
    showError('err-su-confirm', 'Passwords do not match');
    shakeField('su-confirm'); valid = false;
  }
  if (valid && getUser(name)) {
    showGlobalError('signup-global-err', `"${name}" is already registered. Try signing in instead!`);
    valid = false;
  }
  if (!valid) return;

  setButtonLoading('signup-btn', true);
  setTimeout(() => {
    const now = new Date().toISOString();
    const user = {
      name, age, avatar: selectedAvatar,
      passwordHash: simpleHash(password),
      joinDate: now, lastLogin: now,
      moodHistory: [], achievements: ['first_login'], visitCount: 1,
    };
    saveUserData(user);
    saveSession(name, false);
    checkAndAwardAchievements(user);
    setButtonLoading('signup-btn', false);
    showSuccessScreen(user, 'new');
    triggerConfetti();
  }, 800);
}

// ── TOAST ─────────────────────────────────────────────────── //
function showMoodToast(message) {
  const toast = document.getElementById('auth-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('auth-toast-show');
  setTimeout(() => toast.classList.remove('auth-toast-show'), 3500);
}

// ── LOGIN HANDLER ─────────────────────────────────────────── //
function handleLogin(e) {
  e.preventDefault();
  clearErrors();

  const name     = document.getElementById('li-name').value.trim();
  const password = document.getElementById('li-password').value;
  const remember = document.getElementById('remember-me').checked;

  let valid = true;

  if (!name) {
    showError('err-li-name', 'Please enter your name');
    shakeField('li-name'); valid = false;
  }
  if (!password) {
    showError('err-li-pw', 'Please enter your secret key');
    shakeField('li-password'); valid = false;
  }
  if (!valid) return;

  const user = getUser(name);
  if (!user) {
    showGlobalError('login-global-err', `No account found for "${name}". Create one first!`);
    return;
  }
  if (user.passwordHash !== simpleHash(password)) {
    showGlobalError('login-global-err', 'Incorrect secret key. Please try again!');
    shakeField('li-password');
    updateBubble('login-bubble', "Hmm, that doesn't match. Double-check your secret key! 🔐");
    return;
  }

  user.lastLogin  = new Date().toISOString();
  user.visitCount = (user.visitCount || 0) + 1;
  checkAndAwardAchievements(user);
  saveUserData(user);
  saveSession(name, remember);
  showSuccessScreen(user, 'returning');
  triggerConfetti();
}

/* ── ACHIEVEMENTS ─────────────────────────────────────────── */
function checkAndAwardAchievements(user) {
  user.achievements = user.achievements || [];

  // First login
  if (!user.achievements.includes('first_login')) user.achievements.push('first_login');

  // Community helper (visited 5+ times)
  if ((user.visitCount || 0) >= 5 && !user.achievements.includes('comm_helper')) {
    user.achievements.push('comm_helper');
  }

  // Positive mindset (5+ happy moods)
  const happyCount = (user.moodHistory || []).filter(m => m.mood === 'happy').length;
  if (happyCount >= 5 && !user.achievements.includes('positive_mind')) {
    user.achievements.push('positive_mind');
  }

  // 7-day streak
  if (getMoodStreak(user) >= 7 && !user.achievements.includes('mood_streak_7')) {
    user.achievements.push('mood_streak_7');
  }

  return user;
}

/* ── MOOD STREAK CALCULATOR ───────────────────────────────── */
function getMoodStreak(user) {
  if (!user.moodHistory || user.moodHistory.length === 0) return 0;
  const sorted = [...user.moodHistory].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  let streak = 0;
  let checkDate = new Date();
  checkDate.setHours(0, 0, 0, 0);

  for (const entry of sorted) {
    const entryDate = new Date(entry.timestamp);
    entryDate.setHours(0, 0, 0, 0);
    const diff = (checkDate - entryDate) / 86400000;
    if (diff <= 1) { streak++; checkDate = entryDate; }
    else break;
  }
  return streak;
}

// ── SUCCESS SCREEN ────────────────────────────────────────── //
function showSuccessScreen(user, type) {
  showScreen('success');
  const title = document.getElementById('success-title');
  const sub   = document.getElementById('success-sub');
  const achContainer = document.getElementById('success-ach');

  if (type === 'new') {
    title.innerHTML = `Welcome, ${user.name}! <span>🎉</span>`;
    sub.textContent = 'Your account is all set. Your safe space is ready!';
  } else {
    title.innerHTML = `Welcome back, ${user.avatar} ${user.name}!`;
    const days = getDaysAway(user.lastLogin);
    sub.textContent = days > 0 ? `Great to see you again! You were away for ${days} day${days>1?'s':''}.` : `Great to see you! You're all caught up.`;
  }

  achContainer.innerHTML = '';
  (user.achievements || []).forEach((key, i) => {
    const ach = ACHIEVEMENTS[key];
    if (!ach) return;
    const chip = document.createElement('div');
    chip.className = 'ach-chip';
    chip.style.animationDelay = `${i * 0.12}s`;
    chip.innerHTML = `${ach.icon} ${ach.label}`;
    achContainer.appendChild(chip);
  });
  startRedirectCountdown();
}

function getDaysAway(lastLogin) {
  if (!lastLogin) return 0;
  const diff = (new Date() - new Date(lastLogin)) / 86400000;
  return Math.floor(diff);
}

// ── REDIRECT COUNTDOWN ────────────────────────────────────── //
function startRedirectCountdown() {
  const fill  = document.getElementById('countdown-fill');
  const count = document.getElementById('countdown');
  const total = 3000;
  const start = performance.now();
  function tick(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / total, 1);
    if (fill)  fill.style.width  = `${progress * 100}%`;
    if (count) count.textContent = Math.max(Math.ceil(3 - elapsed / 1000), 0);
    if (progress < 1) requestAnimationFrame(tick);
    else goToDashboard();
  }
  requestAnimationFrame(tick);
}

function goToDashboard() {
  window.location.href = 'index.html';
}

/* ── CONFETTI ─────────────────────────────────────────────── */
function triggerConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx    = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height= window.innerHeight;

  const colors = ['#7C3AED','#EC4899','#06B6D4','#F59E0B','#10B981','#FF7A30','#fff'];
  const pieces = [];

  for (let i = 0; i < 160; i++) {
    pieces.push({
      x:     Math.random() * canvas.width,
      y:     -Math.random() * 300,
      w:     Math.random() * 10 + 5,
      h:     Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx:    (Math.random() - 0.5) * 4,
      vy:    Math.random() * 4 + 2,
      rot:   Math.random() * 360,
      rsp:   (Math.random() - 0.5) * 6,
    });
  }

  let frame = 0;
  function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
      p.x  += p.vx;
      p.y  += p.vy;
      p.rot += p.rsp;
      p.vy += 0.05; // gravity
    });
    frame++;
    if (frame < 240) confettiAnim = requestAnimationFrame(drawConfetti);
    else { ctx.clearRect(0, 0, canvas.width, canvas.height); }
  }
  drawConfetti();
}

// ── PASSWORD STRENGTH ─────────────────────────────────────── //
function setupPasswordStrength() {
  const pwInput = document.getElementById('su-password');
  if (!pwInput) return;
  pwInput.addEventListener('input', () => {
    const val   = pwInput.value;
    const fill  = document.getElementById('pw-fill');
    const label = document.getElementById('pw-label');
    if (!fill || !label) return;
    let score = 0;
    if (val.length >= 6)             score++;
    if (val.length >= 10)            score++;
    if (/[A-Z]/.test(val))           score++;
    if (/[0-9]/.test(val))           score++;
    if (/[^A-Za-z0-9]/.test(val))    score++;
    const levels = [
      { pct:'0%',   color:'#EF4444', text:'Too short' },
      { pct:'25%',  color:'#EF4444', text:'Weak' },
      { pct:'50%',  color:'#F59E0B', text:'Fair' },
      { pct:'75%',  color:'#06B6D4', text:'Good' },
      { pct:'100%', color:'#4CD964', text:'Strong 💪' },
    ];
    const lvl = levels[Math.min(score, 4)];
    fill.style.width      = lvl.pct;
    fill.style.background = lvl.color;
    label.textContent     = val ? lvl.text : 'Enter a password';
    label.style.color     = val ? lvl.color : '';
  });
}

// ── INPUT LISTENERS (live validation) ─────────────────────── //
function setupInputListeners() {
  const ageInput = document.getElementById('su-age');
  if (ageInput) {
    ageInput.addEventListener('input', () => {
      const v = parseInt(ageInput.value);
      if (ageInput.value && (isNaN(v) || v < 12 || v > 19)) {
        showError('err-su-age', 'Age must be 12–19');
        ageInput.closest('.field-wrap').classList.add('error-field');
        updateBubble('signup-bubble', "Oops! TeenSphere is only for teens aged 12–19 🎂");
      } else {
        clearError('err-su-age');
        ageInput.closest('.field-wrap').classList.remove('error-field');
      }
    });
  }
  const confirmInput = document.getElementById('su-confirm');
  const pwInput      = document.getElementById('su-password');
  if (confirmInput && pwInput) {
    confirmInput.addEventListener('input', () => {
      if (confirmInput.value && confirmInput.value !== pwInput.value) {
        showError('err-su-confirm', 'Passwords do not match');
        confirmInput.closest('.field-wrap').classList.add('error-field');
      } else {
        clearError('err-su-confirm');
        confirmInput.closest('.field-wrap').classList.remove('error-field');
      }
    });
  }
}

/* ── BUBBLE UPDATER ───────────────────────────────────────── */
function updateBubble(bubbleId, msg) {
  const bubble = document.getElementById(bubbleId);
  if (!bubble) return;
  bubble.style.transform = 'scale(0.9)';
  bubble.style.opacity   = '0';
  setTimeout(() => {
    bubble.innerHTML = msg;
    bubble.style.transition = 'all 0.3s ease';
    bubble.style.transform  = 'scale(1)';
    bubble.style.opacity    = '1';
  }, 150);
}

/* ── ROTATE MASCOT MESSAGES ──────────────────────────────── */
function rotateMascotMessage() {
  let idx = 0;
  setInterval(() => {
    if (currentScreen === 'welcome') {
      const msgs = [
        "Hey! I'm <strong>BuddyFox</strong> 🦊<br>Let's get you set up!",
        "TeenSphere is 100% private 🔒<br>Your data stays on your device.",
        "Join thousands of teens 🌍<br>who are growing together!",
        "I'll be your guide here 💛<br>You're in safe paws!",
      ];
      idx = (idx + 1) % msgs.length;
      updateBubble('welcome-bubble', msgs[idx]);
    }
  }, 4000);
}

/* ── TOGGLE PASSWORD VISIBILITY ──────────────────────────── */
function togglePw(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isPassword = input.type === 'password';
  input.type = isPassword ? 'text' : 'password';
  btn.textContent = isPassword ? '🙈' : '👁️';
}

/* ── ERROR HELPERS ────────────────────────────────────────── */
function showError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.classList.add('visible');
}
function clearError(id) {
  const el = document.getElementById(id);
  if (el) { el.textContent = ''; el.classList.remove('visible'); }
}
function showGlobalError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.classList.add('visible');
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function clearErrors() {
  document.querySelectorAll('.field-error-msg').forEach(el => { el.textContent = ''; el.classList.remove('visible'); });
  document.querySelectorAll('.global-error').forEach(el => el.classList.remove('visible'));
  document.querySelectorAll('.field-wrap').forEach(el => el.classList.remove('error-field'));
}
function shakeField(inputId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const wrap = input.closest('.field-wrap');
  if (!wrap) return;
  wrap.classList.add('error-field');
  wrap.style.animation = 'none';
  void wrap.offsetWidth;
  wrap.style.animation = 'shakeField 0.35s ease';
}
function setButtonLoading(btnId, loading) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.disabled = loading;
  btn.classList.toggle('loading', loading);
}

/* ── DAILY QUOTE (exposed for dashboard use) ─────────────── */
function getDailyQuote() {
  const day = new Date().getDay();
  return DAILY_QUOTES[day % DAILY_QUOTES.length];
}

/* ── GET CURRENT LOGGED-IN USER ──────────────────────────── */
function getCurrentUser() {
  try {
    const session = JSON.parse(localStorage.getItem('ts_session') || '{}');
    if (!session.loggedIn || !session.name) return null;
    return getUser(session.name);
  } catch { return null; }
}

/* ── MOOD TRACKING (used by dashboard integration) ──────── */
function saveMoodForUser(moodKey) {
  const user = getCurrentUser();
  if (!user) return;
  const entry = { mood: moodKey, timestamp: new Date().toISOString() };
  user.moodHistory = user.moodHistory || [];
  // Only one entry per day
  const today = new Date().toLocaleDateString();
  user.moodHistory = user.moodHistory.filter(m => new Date(m.timestamp).toLocaleDateString() !== today);
  user.moodHistory.push(entry);
  // Keep last 30 days
  if (user.moodHistory.length > 30) user.moodHistory = user.moodHistory.slice(-30);
  checkAndAwardAchievements(user);
  saveUserData(user);
  return user;
}

/* ── EXPOSE GLOBALLY ──────────────────────────────────────── */
window.TeenSphereAuth = {
  getCurrentUser,
  getUser,
  logout,
  saveMoodForUser,
  getDailyQuote,
  getMoodStreak,
  ACHIEVEMENTS,
};
