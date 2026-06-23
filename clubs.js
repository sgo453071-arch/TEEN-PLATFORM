// ============================================================
//  CLUBS HUB — clubs.js
//  Community Clubs Hub interactive logic
// ============================================================

// ─── CLUB DATA ───────────────────────────────────────────────
const CLUB_DATA = {
  coding: {
    name: 'Coding Club', emoji: '💻', online: 34,
    seed: [
      { user: 'Aryan', av: '🦁', text: 'Anyone solving LeetCode today? Let\'s do it together! 💡', time: '10:32 AM' },
      { user: 'Priya', av: '🐼', text: 'Just finished two problems on arrays 🔥 feeling productive!', time: '10:38 AM' },
      { user: 'Dev', av: '🦊', text: 'Which language do you guys prefer — Python or JavaScript?', time: '10:45 AM' },
      { user: 'Sakhi', av: '🐨', text: 'Python all the way 🐍 so clean and readable!', time: '10:47 AM' },
    ],
    events: [
      { title: 'Saturday Coding Challenge', date: 'Sat Jun 28', time: '6:00 PM', icon: '⚡' },
      { title: 'Open Source Sprint — Beginners', date: 'Sun Jun 29', time: '4:00 PM', icon: '🚀' },
      { title: 'Code Review Circle', date: 'Mon Jun 30', time: '7:30 PM', icon: '🔍' },
    ],
    challenges: [
      { id: 'coding_c1', title: 'Solve 3 Coding Problems', desc: 'Pick any 3 problems on LeetCode, HackerRank, or Codechef this week.', reward: '+50 Karma', progress: 0 },
      { id: 'coding_c2', title: 'Review a Peer\'s Code', desc: 'Leave thoughtful feedback on a teammate\'s code snippet in the feed.', reward: '+30 Karma', progress: 0 },
      { id: 'coding_c3', title: 'Build a Mini Project', desc: 'Create any small app or script and share it with the club!', reward: '+80 Karma', progress: 0 },
    ]
  },
  study: {
    name: 'Study Together', emoji: '📚', online: 21,
    seed: [
      { user: 'Meera', av: '🦄', text: 'Night Study Session starting in 10 minutes 📖 Join if you can!', time: '7:51 PM' },
      { user: 'Kabir', av: '🦊', text: 'Who is preparing for JEE? Let\'s make a revision group 🎯', time: '7:55 PM' },
      { user: 'Riya', av: '🐰', text: 'Just finished my Physics revision 🔥 Chemistry next!', time: '8:02 PM' },
      { user: 'Anika', av: '🐼', text: 'Pomodoro room is open in session #3 — hopping in now!', time: '8:10 PM' },
    ],
    events: [
      { title: 'Night Study Session — Finals Prep', date: 'Fri Jun 27', time: '8:00 PM', icon: '🌙' },
      { title: 'Pomodoro Marathon (5 rounds)', date: 'Sat Jun 28', time: '10:00 AM', icon: '⏱️' },
      { title: 'Science Revision Room', date: 'Sun Jun 29', time: '3:00 PM', icon: '🔬' },
    ],
    challenges: [
      { id: 'study_c1', title: 'Complete 5 Pomodoro Sessions', desc: 'Use any Pomodoro timer to complete 5 focused study rounds (25 min each).', reward: '+50 Karma', progress: 0 },
      { id: 'study_c2', title: 'Share a Study Note', desc: 'Post a revision note or mind-map in the club feed for peers to learn from.', reward: '+25 Karma', progress: 0 },
    ]
  },
  arts: {
    name: 'Creative Arts', emoji: '🎨', online: 18,
    seed: [
      { user: 'Zara', av: '🦋', text: 'Just posted my digital portrait! Would love feedback 🎨✨', time: '2:20 PM' },
      { user: 'Leo', av: '🐨', text: 'Working on an illustration for the June art challenge 🖌️', time: '2:35 PM' },
      { user: 'Tara', av: '🐼', text: 'Photography submission for this week is up! Check the feed 📷', time: '3:00 PM' },
    ],
    events: [
      { title: 'June Digital Art Challenge', date: 'Wed Jun 25', time: '5:00 PM', icon: '🖌️' },
      { title: 'Photography Walk — Virtual', date: 'Sat Jun 28', time: '11:00 AM', icon: '📷' },
      { title: 'Graphic Design Feedback Circle', date: 'Sun Jun 29', time: '2:00 PM', icon: '🎭' },
    ],
    challenges: [
      { id: 'arts_c1', title: 'Upload One Artwork', desc: 'Create and share any original artwork — drawing, photography, or digital design!', reward: '+50 Karma', progress: 0 },
      { id: 'arts_c2', title: 'Leave 3 Encouraging Comments', desc: 'React positively to three of your fellow club members\' creative works.', reward: '+20 Karma', progress: 0 },
    ]
  },
  speaking: {
    name: 'Public Speaking', emoji: '🎤', online: 12,
    seed: [
      { user: 'Rahul', av: '🦁', text: 'Debate topic for this week: "Social Media does more harm than good" — your thoughts? 🗣️', time: '4:00 PM' },
      { user: 'Nidhi', av: '🦄', text: 'Practicing my 2-minute pitch on climate awareness. Nervous but excited! 💪', time: '4:20 PM' },
      { user: 'Arjun', av: '🐰', text: 'Just did my first mock TED talk in front of 5 people. Game changer! 🎤', time: '4:45 PM' },
    ],
    events: [
      { title: 'Mini Debate Competition', date: 'Thu Jun 26', time: '5:30 PM', icon: '🗣️' },
      { title: 'Extempore Speaking Round', date: 'Sat Jun 28', time: '3:00 PM', icon: '⚡' },
      { title: 'Confidence Workshop', date: 'Sun Jun 29', time: '5:00 PM', icon: '💪' },
    ],
    challenges: [
      { id: 'speaking_c1', title: 'Record a 2-minute Speech', desc: 'Pick any topic and record yourself. Share the key takeaway in the club feed.', reward: '+50 Karma', progress: 0 },
      { id: 'speaking_c2', title: 'Participate in a Debate Thread', desc: 'Share your stance and reasoning on the week\'s debate topic in the feed.', reward: '+30 Karma', progress: 0 },
    ]
  },
  gaming: {
    name: 'Gaming & Esports', emoji: '🎮', online: 47,
    seed: [
      { user: 'Vikram', av: '🦁', text: 'Squad anyone? Free Fire lobby open 🎮🔥', time: '9:00 PM' },
      { user: 'Jay', av: '🐼', text: 'Chess tournament signups close tomorrow — link in bio!', time: '9:10 PM' },
      { user: 'Anaya', av: '🦊', text: 'Does anyone play Minecraft survival? Looking for co-op partners 🌳', time: '9:22 PM' },
      { user: 'Sid', av: '🐨', text: 'VOD review of last weekend\'s tourney is up! Learned so much 🏆', time: '9:35 PM' },
    ],
    events: [
      { title: 'Weekend Esports Tournament', date: 'Sat Jun 28', time: '7:00 PM', icon: '🏆' },
      { title: 'Chess Club Open Round', date: 'Sun Jun 29', time: '6:00 PM', icon: '♟️' },
      { title: 'Game Strategy Workshop', date: 'Mon Jun 30', time: '8:00 PM', icon: '🎯' },
    ],
    challenges: [
      { id: 'gaming_c1', title: 'Join a Club Tournament', desc: 'Sign up and participate in this week\'s friendly esports or board game tournament.', reward: '+50 Karma', progress: 0 },
      { id: 'gaming_c2', title: 'Mentor a Beginner Gamer', desc: 'Share tips or guide a newer member in any game of your choice.', reward: '+40 Karma', progress: 0 },
    ]
  },
  career: {
    name: 'Career Explorers', emoji: '🚀', online: 29,
    seed: [
      { user: 'Ishaan', av: '🦋', text: 'What career excites you most right now? I\'m obsessed with AI & robotics 🤖', time: '6:00 PM' },
      { user: 'Pooja', av: '🐼', text: 'Shared my 12th-to-college roadmap in the group. Let me know if it helps!', time: '6:15 PM' },
      { user: 'Harsh', av: '🦄', text: 'Had a mock interview with a mentor today. Learned SO much about FAANG prep 💼', time: '6:30 PM' },
    ],
    events: [
      { title: 'Resume Clinic with Mentors', date: 'Fri Jun 27', time: '5:00 PM', icon: '📝' },
      { title: 'Skill Roadmap Masterclass', date: 'Sat Jun 28', time: '4:00 PM', icon: '🗺️' },
      { title: 'Career AMA (Ask Me Anything)', date: 'Sun Jun 29', time: '7:00 PM', icon: '💬' },
    ],
    challenges: [
      { id: 'career_c1', title: 'Write Your Career Goal Statement', desc: 'Draft a 2-sentence goal for where you want to be in 5 years and share it in the feed.', reward: '+50 Karma', progress: 0 },
      { id: 'career_c2', title: 'Complete a Free Online Course Module', desc: 'Finish one lesson on Coursera, YouTube, or Khan Academy and share your learnings.', reward: '+60 Karma', progress: 0 },
    ]
  }
};

// Leaderboard seed data
const LEADERBOARD_SEED = [
  { name: 'Aryan S.', av: '🦁', karma: 580, contributions: 42 },
  { name: 'Meera K.', av: '🦄', karma: 475, contributions: 37 },
  { name: 'Dev R.', av: '🦊', karma: 390, contributions: 29 },
  { name: 'Zara M.', av: '🦋', karma: 320, contributions: 24 },
  { name: 'Vikram P.', av: '🐼', karma: 255, contributions: 18 },
];

// ─── STATE ────────────────────────────────────────────────────
let clubsState = {
  joined: {},         // { clubId: true }
  messages: {},       // { clubId: [{ user, av, text, time, likes }] }
  completedChallenges: {}, // { challengeId: true }
  registeredEvents: {},    // { eventKey: true }
  eventsAttended: 0,
  challengesCompleted: 0,
  clubsKarma: 0,
  badges: [],         // ['first_club', 'active_member', ...]
};

let activeClubId = null;
let confettiActive = false;

// ─── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadClubsState();
  renderClubCards();
  renderLeaderboard();
  updateStatsBar();
  renderAchievementStrip();
  animateCounters();
});

// ─── PERSISTENCE ──────────────────────────────────────────────
function saveClubsState() {
  localStorage.setItem('clubs_state', JSON.stringify(clubsState));
}

function loadClubsState() {
  const raw = localStorage.getItem('clubs_state');
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      clubsState = Object.assign(clubsState, parsed);
    } catch(e) {}
  }
}

// ─── RENDER CLUB CARDS ────────────────────────────────────────
function renderClubCards() {
  Object.keys(CLUB_DATA).forEach(clubId => {
    const btn = document.querySelector(`.club-join-btn[data-club="${clubId}"]`);
    const card = document.getElementById(`club-${clubId}`);
    if (!btn || !card) return;

    if (clubsState.joined[clubId]) {
      btn.textContent = `Open ${CLUB_DATA[clubId].emoji} Club Room`;
      btn.classList.add('is-joined');
      card.classList.add('joined');
      btn.setAttribute('onclick', `openClubRoom('${clubId}')`);
    }
  });
}

// ─── JOIN CLUB ────────────────────────────────────────────────
function joinClub(btn) {
  const clubId = btn.getAttribute('data-club');
  const clubName = btn.getAttribute('data-name');
  const clubEmoji = btn.getAttribute('data-emoji');

  if (clubsState.joined[clubId]) {
    openClubRoom(clubId);
    return;
  }

  // Ripple effect on button
  createRipple(btn, event);

  // Mark as joined
  clubsState.joined[clubId] = true;

  // Init messages with seed data
  if (!clubsState.messages[clubId]) {
    clubsState.messages[clubId] = CLUB_DATA[clubId].seed.map(m => ({
      ...m, likes: Math.floor(Math.random() * 12) + 1, liked: false
    }));
  }

  // Award karma
  const karmaEarned = 10;
  clubsState.clubsKarma += karmaEarned;
  awardKarma(karmaEarned); // updates main dashboard karma

  // Badges
  const isFirstClub = Object.keys(clubsState.joined).length === 1;
  if (isFirstClub) {
    unlockBadge('first_club');
    fireConfetti();
  }
  if (Object.keys(clubsState.joined).length >= 3) {
    unlockBadge('active_member');
  }

  saveClubsState();
  updateStatsBar();
  renderAchievementStrip();

  // Update card UI
  const card = document.getElementById(`club-${clubId}`);
  if (card) card.classList.add('joined');
  btn.textContent = `Open ${clubEmoji} Club Room`;
  btn.classList.add('is-joined');
  btn.setAttribute('onclick', `openClubRoom('${clubId}')`);

  // Toast
  showClubsToast(`🎉 Welcome to ${clubName}!\n+10 Karma · +1 Community Badge`);

  // Open room automatically after brief delay
  setTimeout(() => openClubRoom(clubId), 800);
}

// ─── OPEN CLUB ROOM ───────────────────────────────────────────
function openClubRoom(clubId) {
  activeClubId = clubId;
  const data = CLUB_DATA[clubId];

  document.getElementById('room-emoji').textContent = data.emoji;
  document.getElementById('room-name').textContent = data.name;
  document.getElementById('room-online-count').textContent = data.online;

  // Reset to feed tab
  switchRoomTab('feed', document.querySelector('.room-tab'));

  // Render feed
  renderFeed(clubId);

  // Render events
  renderEvents(clubId);

  // Render challenges
  renderChallenges(clubId);

  // Show overlay
  const overlay = document.getElementById('club-room-overlay');
  overlay.style.display = 'flex';

  // Prevent body scroll
  document.body.style.overflow = 'hidden';
}

function closeClubRoom() {
  document.getElementById('club-room-overlay').style.display = 'none';
  document.body.style.overflow = '';
  activeClubId = null;
}

// ─── ROOM TABS ────────────────────────────────────────────────
function switchRoomTab(tabId, clickedBtn) {
  document.querySelectorAll('.room-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.room-tab-pane').forEach(p => p.classList.remove('active'));

  if (clickedBtn) clickedBtn.classList.add('active');
  const pane = document.getElementById(`room-tab-${tabId}`);
  if (pane) pane.classList.add('active');
}

// ─── FEED ─────────────────────────────────────────────────────
function renderFeed(clubId) {
  const feed = document.getElementById('room-feed');
  feed.innerHTML = '';

  const messages = clubsState.messages[clubId] || [];
  messages.forEach((msg, idx) => {
    feed.appendChild(buildFeedPost(msg, idx, clubId));
  });

  feed.scrollTop = feed.scrollHeight;
}

function buildFeedPost(msg, idx, clubId) {
  const div = document.createElement('div');
  div.className = 'feed-post';
  div.innerHTML = `
    <div class="feed-post-header">
      <div class="feed-avatar">${msg.av}</div>
      <span class="feed-username">${msg.user}</span>
      <span class="feed-time">${msg.time}</span>
    </div>
    <p class="feed-text">${escHtml(msg.text)}</p>
    <div class="feed-actions">
      <button class="feed-action-btn ${msg.liked ? 'liked' : ''}" onclick="likePost('${clubId}', ${idx}, this)">
        ${msg.liked ? '❤️' : '🤍'} ${msg.likes}
      </button>
      <button class="feed-action-btn" onclick="reactPost(this)">😄 React</button>
    </div>
  `;
  return div;
}

function likePost(clubId, idx, btn) {
  const messages = clubsState.messages[clubId];
  if (!messages || !messages[idx]) return;

  if (messages[idx].liked) {
    messages[idx].liked = false;
    messages[idx].likes = Math.max(0, messages[idx].likes - 1);
    btn.classList.remove('liked');
  } else {
    messages[idx].liked = true;
    messages[idx].likes++;
    btn.classList.add('liked');
    unlockBadge('social_butterfly');
  }

  btn.innerHTML = `${messages[idx].liked ? '❤️' : '🤍'} ${messages[idx].likes}`;
  saveClubsState();
}

function reactPost(btn) {
  const reactions = ['😄', '🔥', '👏', '💡', '🚀'];
  btn.textContent = reactions[Math.floor(Math.random() * reactions.length)] + ' React';
  setTimeout(() => { btn.textContent = '😄 React'; }, 1500);
}

function postClubMessage(e) {
  e.preventDefault();
  const input = document.getElementById('room-msg-input');
  const text = input.value.trim();
  if (!text || !activeClubId) return;

  const userName = localStorage.getItem('teen_username') || 'You';
  const userAvatar = localStorage.getItem('teen_avatar') || '🦊';
  const now = new Date();
  const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const newMsg = { user: userName, av: userAvatar, text, time, likes: 0, liked: false };

  if (!clubsState.messages[activeClubId]) {
    clubsState.messages[activeClubId] = [];
  }
  clubsState.messages[activeClubId].push(newMsg);

  const idx = clubsState.messages[activeClubId].length - 1;
  const feed = document.getElementById('room-feed');
  feed.appendChild(buildFeedPost(newMsg, idx, activeClubId));
  feed.scrollTop = feed.scrollHeight;

  input.value = '';
  saveClubsState();

  // Award karma for community participation
  clubsState.clubsKarma += 5;
  awardKarma(5);
  updateStatsBar();
  unlockBadge('social_butterfly');
}

function appendEmojiToInput(emoji) {
  const input = document.getElementById('room-msg-input');
  input.value += emoji;
  input.focus();
}

// ─── EVENTS ───────────────────────────────────────────────────
function renderEvents(clubId) {
  const container = document.getElementById('room-events-list');
  container.innerHTML = '';

  const events = CLUB_DATA[clubId].events || [];
  events.forEach((ev, idx) => {
    const key = `${clubId}_event_${idx}`;
    const registered = clubsState.registeredEvents[key];

    const card = document.createElement('div');
    card.className = 'event-card';
    card.innerHTML = `
      <div style="font-size:32px;">${ev.icon}</div>
      <div class="event-info" style="flex-grow:1;">
        <h4>${ev.title}</h4>
        <div class="event-meta">
          <span>📅 ${ev.date}</span>
          <span>⏰ ${ev.time}</span>
        </div>
      </div>
      <button class="event-join-btn ${registered ? 'registered' : ''}"
        onclick="registerEvent('${clubId}', ${idx}, this)">
        ${registered ? '✓ Registered' : 'Join Event'}
      </button>
    `;
    container.appendChild(card);
  });
}

function registerEvent(clubId, idx, btn) {
  const key = `${clubId}_event_${idx}`;
  if (clubsState.registeredEvents[key]) return;

  clubsState.registeredEvents[key] = true;
  clubsState.eventsAttended++;
  clubsState.clubsKarma += 20;
  awardKarma(20);

  btn.textContent = '✓ Registered';
  btn.classList.add('registered');

  unlockBadge('event_participant');
  saveClubsState();
  updateStatsBar();
  showClubsToast('🎯 Event registered! +20 Karma Points');
}

// ─── CHALLENGES ───────────────────────────────────────────────
function renderChallenges(clubId) {
  const container = document.getElementById('room-challenges-list');
  container.innerHTML = '';

  const challenges = CLUB_DATA[clubId].challenges || [];
  challenges.forEach(ch => {
    const done = !!clubsState.completedChallenges[ch.id];
    const card = document.createElement('div');
    card.className = 'challenge-card';
    card.innerHTML = `
      <div class="challenge-top">
        <span class="challenge-title">${ch.title}</span>
        <span class="challenge-reward">${ch.reward}</span>
      </div>
      <p class="challenge-desc">${ch.desc}</p>
      <div class="challenge-progress-row">
        <div class="challenge-progress-bar">
          <div class="challenge-progress-fill" style="width:${done ? '100' : '0'}%"></div>
        </div>
        <button class="challenge-complete-btn ${done ? 'completed' : ''}"
          onclick="completeChallenge('${ch.id}', '${ch.reward}', this)">
          ${done ? '✓ Done' : 'Mark Done'}
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

function completeChallenge(challengeId, rewardStr, btn) {
  if (clubsState.completedChallenges[challengeId]) return;

  // Animate progress bar
  const card = btn.closest('.challenge-card');
  const fill = card.querySelector('.challenge-progress-fill');
  fill.style.width = '100%';

  clubsState.completedChallenges[challengeId] = true;
  clubsState.challengesCompleted++;

  // Parse karma from reward string e.g. "+50 Karma"
  const karmaMatch = rewardStr.match(/\+(\d+)/);
  const karmaVal = karmaMatch ? parseInt(karmaMatch[1]) : 20;
  clubsState.clubsKarma += karmaVal;
  awardKarma(karmaVal);

  btn.textContent = '✓ Done';
  btn.classList.add('completed');

  if (clubsState.challengesCompleted >= 5) unlockBadge('community_leader');

  saveClubsState();
  updateStatsBar();
  showClubsToast(`🚀 Challenge complete! ${rewardStr} added`);
}

// ─── LEADERBOARD ──────────────────────────────────────────────
function renderLeaderboard() {
  const container = document.getElementById('leaderboard-rows');
  if (!container) return;

  const username = localStorage.getItem('teen_username') || 'You';
  const avatar = localStorage.getItem('teen_avatar') || '🦊';
  const karma = parseInt(localStorage.getItem('teen_karma') || '120');

  // Merge current user into leaderboard
  let board = [...LEADERBOARD_SEED, { name: username, av: avatar, karma, contributions: Math.floor(karma / 12), isMe: true }];
  board.sort((a, b) => b.karma - a.karma);

  const rankEmojis = ['🥇', '🥈', '🥉'];
  const rankClasses = ['gold', 'silver', 'bronze'];

  container.innerHTML = '';
  board.slice(0, 6).forEach((entry, i) => {
    const row = document.createElement('div');
    row.className = `lb-row${entry.isMe ? ' is-current-user' : ''}`;
    row.innerHTML = `
      <span class="lb-rank ${rankClasses[i] || ''}">${rankEmojis[i] || (i + 1)}</span>
      <span class="lb-member">
        <div class="lb-avatar">${entry.av}</div>
        ${entry.name}${entry.isMe ? ' <span style="color:var(--orange-primary);font-size:12px;">(You)</span>' : ''}
      </span>
      <span class="lb-karma">${entry.karma}</span>
      <span class="lb-contributions">${entry.contributions} posts</span>
    `;
    container.appendChild(row);
  });
}

// ─── STATS BAR ────────────────────────────────────────────────
function updateStatsBar() {
  const joinedCount = Object.keys(clubsState.joined).length;
  setCounter('stat-joined', joinedCount);
  setCounter('stat-events', clubsState.eventsAttended);
  setCounter('stat-challenges', clubsState.challengesCompleted);
  setCounter('stat-karma-clubs', clubsState.clubsKarma);
}

function setCounter(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

// Animated counter for first render
function animateCounters() {
  document.querySelectorAll('.clubs-stat-num').forEach(el => {
    const target = parseInt(el.textContent) || 0;
    if (target === 0) return;
    let current = 0;
    const step = Math.max(1, Math.floor(target / 30));
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current;
      if (current >= target) clearInterval(timer);
    }, 30);
  });
}

// ─── ACHIEVEMENTS ─────────────────────────────────────────────
function unlockBadge(badgeId) {
  if (clubsState.badges.includes(badgeId)) return;
  clubsState.badges.push(badgeId);
  renderAchievementStrip();
  saveClubsState();
}

function renderAchievementStrip() {
  document.querySelectorAll('.achievement-badge').forEach(el => {
    const badge = el.getAttribute('data-badge');
    if (clubsState.badges.includes(badge)) {
      el.classList.remove('locked');
      el.classList.add('unlocked');
    }
  });
}

// ─── CONFETTI ENGINE ──────────────────────────────────────────
function fireConfetti() {
  if (confettiActive) return;
  confettiActive = true;

  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    r: Math.random() * 8 + 4,
    d: Math.random() * 2 + 1,
    color: ['#FF7A30', '#FFEFE5', '#FF3B30', '#4CD964', '#007AFF', '#FFB300'][Math.floor(Math.random() * 6)],
    tilt: Math.random() * 10 - 10,
    tiltAngle: 0,
    tiltSpeed: Math.random() * 0.1 + 0.05,
  }));

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.ellipse(p.x, p.y, p.r, p.r * 0.4, p.tilt, 0, Math.PI * 2);
      ctx.fill();
      p.y += p.d;
      p.x += Math.sin(frame * 0.02) * 1.2;
      p.tiltAngle += p.tiltSpeed;
      p.tilt = Math.sin(p.tiltAngle) * 12;
    });
    frame++;
    if (frame < 200) requestAnimationFrame(draw);
    else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiActive = false;
    }
  }
  draw();
}

// ─── RIPPLE EFFECT ────────────────────────────────────────────
function createRipple(btn, e) {
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  const size = Math.max(rect.width, rect.height);
  const clientX = e && e.clientX ? e.clientX : rect.left + rect.width / 2;
  const clientY = e && e.clientY ? e.clientY : rect.top + rect.height / 2;
  ripple.style.cssText = `
    width:${size}px;height:${size}px;
    left:${clientX - rect.left - size / 2}px;
    top:${clientY - rect.top - size / 2}px;
  `;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
}

// ─── CLUBS TOAST ──────────────────────────────────────────────
function showClubsToast(message) {
  // Reuse the dashboard showToast if available, else fallback
  if (typeof showToast === 'function') {
    showToast(message, 'success');
  } else {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-icon">🧡</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  }
}

// ─── UTILITY ──────────────────────────────────────────────────
function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// Refresh leaderboard when clubs section is opened (so user karma is current)
const _originalSwitchSection = window.switchSection;
window.switchSection = function(sectionId) {
  if (typeof _originalSwitchSection === 'function') _originalSwitchSection(sectionId);
  if (sectionId === 'clubs') {
    updateStatsBar();
    renderAchievementStrip();
    renderLeaderboard();
    animateCounters();
  }
};
