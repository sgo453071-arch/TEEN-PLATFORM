// ============================================================
//  IMPACT.JS — Mentor Spotlight & Impact India Map
// ============================================================

// ─── MENTOR DATA ─────────────────────────────────────────────
const MENTORS = [
  { id:'m1', name:'Aanya Sharma', inst:'IIT Delhi', grad:'\'26', specialty:'JEE Mentor', filter:'academics', av:'🦄', sessions:28, students:120, rating:4.9, color:'#E8F5E9' },
  { id:'m2', name:'Rohan Mehta', inst:'BITS Pilani', grad:'\'25', specialty:'Coding Mentor', filter:'coding', av:'🦁', sessions:22, students:98, rating:4.8, color:'#FFEFE5' },
  { id:'m3', name:'Mehak Kaur', inst:'AIIMS Delhi', grad:'\'26', specialty:'NEET Mentor', filter:'academics', av:'🐼', sessions:30, students:145, rating:4.9, color:'#FCE4EC' },
  { id:'m4', name:'Arjun Verma', inst:'IIT Bombay', grad:'\'25', specialty:'Career Guide', filter:'career', av:'🐨', sessions:18, students:82, rating:4.9, color:'#E3F2FD' },
  { id:'m5', name:'Siya Malhotra', inst:'NLSIU Bengaluru', grad:'\'25', specialty:'Law & CLAT Mentor', filter:'academics', av:'🦋', sessions:16, students:74, rating:4.9, color:'#EDE7F6' },
  { id:'m6', name:'Kabir Nath', inst:'IIM Ahmedabad', grad:'\'25', specialty:'Entrepreneurship', filter:'entrepreneurship', av:'🦊', sessions:24, students:110, rating:4.8, color:'#FFF3E0' },
  { id:'m7', name:'Priya Krishnan', inst:'Ashoka University', grad:'\'26', specialty:'Public Speaker', filter:'speaking', av:'🌟', sessions:19, students:88, rating:4.9, color:'#E8EAF6' },
  { id:'m8', name:'Dev Sharma', inst:'Delhi University', grad:'\'25', specialty:'Wellness Coach', filter:'wellness', av:'🌈', sessions:32, students:160, rating:4.8, color:'#E0F7FA' },
  { id:'m9', name:'Ishaan Kapoor', inst:'VIT Vellore', grad:'\'26', specialty:'Python & ML', filter:'coding', av:'🤖', sessions:20, students:95, rating:4.7, color:'#F3E5F5' },
  { id:'m10', name:'Pooja Gupta', inst:'Chandigarh Univ.', grad:'\'25', specialty:'Study Strategist', filter:'academics', av:'📚', sessions:26, students:115, rating:4.9, color:'#E8F5E9' },
  { id:'m11', name:'Harsh Agarwal', inst:'IIT Roorkee', grad:'\'25', specialty:'Career Roadmaps', filter:'career', av:'🚀', sessions:21, students:100, rating:4.8, color:'#FFF8E1' },
  { id:'m12', name:'Ananya Bose', inst:'Jadavpur Univ.', grad:'\'26', specialty:'Mindfulness', filter:'wellness', av:'🌸', sessions:15, students:70, rating:4.9, color:'#FCE4EC' },
];

// ─── CITY DATA ────────────────────────────────────────────────
const CITIES = [
  // Tier 1 — large pins
  { id:'delhi',      name:'Delhi',       cx:148, cy:152, tier:1, students:28450, sessions:2540, doubts:4230, clubs:28, karma:12450 },
  { id:'mumbai',     name:'Mumbai',      cx:78,  cy:319, tier:1, students:14200, sessions:1820, doubts:2900, clubs:18, karma:8200 },
  { id:'bengaluru',  name:'Bengaluru',   cx:156, cy:426, tier:1, students:12100, sessions:1540, doubts:2500, clubs:15, karma:7400 },
  { id:'hyderabad',  name:'Hyderabad',   cx:171, cy:348, tier:1, students:10800, sessions:1380, doubts:2200, clubs:13, karma:6800 },
  { id:'chennai',    name:'Chennai',     cx:200, cy:422, tier:1, students:9600,  sessions:1200, doubts:1980, clubs:12, karma:6000 },
  { id:'pune',       name:'Pune',        cx:96,  cy:330, tier:1, students:6540,  sessions:840,  doubts:1400, clubs:9,  karma:4200 },
  // Tier 2 — medium pins
  { id:'chandigarh', name:'Chandigarh',  cx:143, cy:118, tier:2, students:11230, sessions:1400, doubts:2100, clubs:14, karma:7100 },
  { id:'lucknow',    name:'Lucknow',     cx:212, cy:186, tier:2, students:7650,  sessions:980,  doubts:1620, clubs:10, karma:5200 },
  { id:'jaipur',     name:'Jaipur',      cx:127, cy:184, tier:2, students:7230,  sessions:920,  doubts:1510, clubs:9,  karma:4900 },
  { id:'indore',     name:'Indore',      cx:127, cy:257, tier:2, students:5800,  sessions:740,  doubts:1230, clubs:7,  karma:3900 },
  { id:'bhopal',     name:'Bhopal',      cx:153, cy:246, tier:2, students:5200,  sessions:660,  doubts:1100, clubs:6,  karma:3500 },
  { id:'dehradun',   name:'Dehradun',    cx:163, cy:125, tier:2, students:8940,  sessions:1120, doubts:1840, clubs:11, karma:5800 },
  // North India Focus — smaller pins
  { id:'saharanpur', name:'Saharanpur',  cx:154, cy:131, tier:3, students:12860, sessions:1580, doubts:2480, clubs:16, karma:8100, special:true },
  { id:'meerut',     name:'Meerut',      cx:157, cy:144, tier:3, students:4200,  sessions:540,  doubts:890,  clubs:5,  karma:2900 },
  { id:'noida',      name:'Noida',       cx:152, cy:156, tier:3, students:5100,  sessions:660,  doubts:1090, clubs:6,  karma:3600 },
  { id:'ghaziabad',  name:'Ghaziabad',   cx:155, cy:150, tier:3, students:3800,  sessions:490,  doubts:810,  clubs:4,  karma:2600 },
  { id:'kanpur',     name:'Kanpur',      cx:200, cy:191, tier:3, students:4800,  sessions:620,  doubts:1020, clubs:5,  karma:3400 },
  { id:'agra',       name:'Agra',        cx:161, cy:177, tier:3, students:3600,  sessions:460,  doubts:760,  clubs:4,  karma:2400 },
];

// Leaderboard order
const LB_ORDER = ['delhi','saharanpur','chandigarh','dehradun','lucknow','jaipur','pune','bengaluru','mumbai','hyderabad'];

// Success Stories
const STORIES = [
  {
    av:'🦄', name:'Ria Desai', meta:'Class 12, Pune → IIT Bombay',
    before:'"I was completely lost about JEE. No one in my family had ever cracked an engineering entrance. I was going in circles with self-study."',
    after:'"After 3 mentorship sessions with Aanya from the Coding Club, I had a clear 6-month roadmap. I cleared JEE Advanced. This platform changed everything."'
  },
  {
    av:'🦁', name:'Aryan Singh', meta:'Class 11, Saharanpur → Coding Club',
    before:'"I wanted to learn programming but didn\'t know where to start. YouTube was overwhelming and I had no guidance. I felt like tech wasn\'t for me."',
    after:'"Rohan walked me through everything from HTML to React in just 2 months. I built my first real project and now I\'m contributing to open source. I feel unstoppable."'
  },
  {
    av:'🌸', name:'Priya Kapoor', meta:'Class 10, Chandigarh',
    before:'"Anxiety before every exam made studying impossible. I couldn\'t talk to anyone — not even my parents — about how overwhelmed I felt."',
    after:'"Through the Mental Wellness sessions on Teens Helpline, I found strategies that actually work. Dev helped me build routines that turned my marks from 55% to 88%."'
  },
  {
    av:'🐼', name:'Kabir Mehra', meta:'Class 12, Delhi → MBBS at AIIMS',
    before:'"NEET felt like a mountain I could never climb. 11 lakh students compete. I didn\'t believe I could be one of the lucky ones."',
    after:'"Mehak\'s NEET sessions were gold. She shared the exact resources and timeboxing strategies that got her in. I followed them for 4 months. I\'m now studying at AIIMS Jodhpur."'
  },
];

// City modal data
const CITY_MODAL_DATA = {
  delhi: {
    name:'Delhi Community Hub', sub:'National Capital Region • Northern India',
    stats:[{icon:'👥',num:'28,450',lbl:'Students'},{icon:'🤝',num:'185',lbl:'Volunteers'},{icon:'📅',num:'340',lbl:'Events Held'},{icon:'⏱️',num:'12,400',lbl:'Study Hours'}],
    clubs:['💻 Coding Club','📚 Study Together','🎤 Public Speaking','🚀 Career Explorers','🎮 Gaming Club'],
    mentors:[{av:'🦄',name:'Aanya Sharma',sub:'IIT Delhi • JEE'},{av:'🦁',name:'Vikram Patel',sub:'IIT Delhi • Coding'},{av:'🌟',name:'Neha Gupta',sub:'DU • Career Guide'}],
    growth:[35,42,48,55,60,68,74,82,90,102,115,130]
  },
  saharanpur: {
    name:'Saharanpur Community Hub', sub:'Uttar Pradesh • Northern India',
    stats:[{icon:'👥',num:'12,860',lbl:'Students'},{icon:'🤝',num:'38',lbl:'Volunteers'},{icon:'📅',num:'62',lbl:'Events Held'},{icon:'⏱️',num:'3,420',lbl:'Study Hours'}],
    clubs:['💻 Coding Club','📚 Study Together','🎤 Public Speaking'],
    mentors:[{av:'🦊',name:'Shourya Garg',sub:'IIT Bombay • Full Stack'},{av:'🐨',name:'Divya Rana',sub:'Roorkee • Academics'}],
    growth:[12,18,24,30,38,44,52,60,72,85,98,115]
  },
  chandigarh: {
    name:'Chandigarh Community Hub', sub:'Punjab/Haryana • Northern India',
    stats:[{icon:'👥',num:'11,230',lbl:'Students'},{icon:'🤝',num:'52',lbl:'Volunteers'},{icon:'📅',num:'88',lbl:'Events Held'},{icon:'⏱️',num:'5,100',lbl:'Study Hours'}],
    clubs:['📚 Study Together','🚀 Career Explorers','🎨 Creative Arts','💻 Coding Club'],
    mentors:[{av:'🌈',name:'Simran Kaur',sub:'PEC Chandigarh • Tech'},{av:'🦋',name:'Rahul Sharma',sub:'MCM DAV • Wellness'}],
    growth:[20,25,30,38,45,54,62,70,78,88,100,112]
  }
};

// Activity Feed Events
const ACTIVITY_EVENTS = [
  { icon:'📚', text:'<strong>New Study Club</strong> created in Chandigarh', time:'2 min ago' },
  { icon:'💻', text:'<strong>Coding Workshop</strong> completed in Delhi — 45 students attended', time:'5 min ago' },
  { icon:'🎯', text:'<strong>Career Session</strong> hosted in Saharanpur by Shourya', time:'8 min ago' },
  { icon:'🧠', text:'<strong>Wellness Event</strong> completed in Jaipur — 30 teens participated', time:'12 min ago' },
  { icon:'🏆', text:'<strong>Leaderboard milestone</strong> — Delhi reaches 28,000 students!', time:'15 min ago' },
  { icon:'🚀', text:'<strong>New Mentor</strong> Priya Krishnan joined from Pune', time:'18 min ago' },
  { icon:'🎤', text:'<strong>Debate Competition</strong> wrap-up in Lucknow — 20 speakers', time:'22 min ago' },
  { icon:'📍', text:'<strong>New City Unlocked:</strong> Guwahati joins the Teens Helpline network', time:'30 min ago' },
];

// ─── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderMentorCards('all');
  setupMentorFilter();
  renderStoriesCarousel();
  setupCarousel();
  renderCityPins();
  renderLeaderboard();
  renderActivityFeed();
  animateAllCounters();
  setupCityTooltip();
});

// ─── ANIMATED COUNTERS ────────────────────────────────────────
function animateAllCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('[data-target]').forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const formatted = el.getAttribute('data-formatted') === 'true';
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = formatted ? current.toLocaleString('en-IN') : current;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = formatted ? target.toLocaleString('en-IN') : target;
  }
  requestAnimationFrame(update);
}

// ─── MENTOR CARDS ─────────────────────────────────────────────
function renderMentorCards(filter) {
  const grid = document.getElementById('mentor-cards-grid');
  const filtered = filter === 'all' ? MENTORS : MENTORS.filter(m => m.filter === filter);

  grid.innerHTML = '';
  filtered.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'mentor-card';
    card.style.animationDelay = `${i * 60}ms`;
    card.innerHTML = `
      <div class="mc-avatar" style="background:${m.color};">
        ${m.av}
        <div class="mc-online-dot"></div>
      </div>
      <div class="mc-name">${m.name} <span style="color:var(--orange-primary);font-size:13px;">✓</span></div>
      <div class="mc-inst">${m.inst} ${m.grad}</div>
      <div class="mc-specialty">${m.specialty}</div>
      <div class="mc-stats">
        <div class="mc-stat"><strong>${m.sessions}</strong><span>Sessions</span></div>
        <div class="mc-stat"><strong>${m.students}</strong><span>Students</span></div>
      </div>
      <div class="mc-rating">★★★★★ ${m.rating}</div>
      <div class="mc-actions">
        <button class="mc-btn primary" onclick="showBookingToast('${m.name}')">Book</button>
        <button class="mc-btn" onclick="showBookingToast('${m.name}','question')">Ask</button>
      </div>
    `;
    grid.appendChild(card);
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-grey);font-size:15px;">No mentors in this category yet. Check back soon! 🚀</div>`;
  }
}

function setupMentorFilter() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', function() {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      renderMentorCards(this.getAttribute('data-filter'));
    });
  });
}

// ─── STORIES CAROUSEL ─────────────────────────────────────────
let currentSlide = 0;
let carouselTimer = null;

function renderStoriesCarousel() {
  const track = document.getElementById('stories-track');
  const nav = document.getElementById('carousel-nav');

  track.innerHTML = '';
  STORIES.forEach(story => {
    const slide = document.createElement('div');
    slide.className = 'story-slide';
    slide.innerHTML = `
      <div class="story-before">
        <div class="story-label">😔 Before Mentorship</div>
        <div class="story-quote">${story.before}</div>
      </div>
      <div>
        <div class="story-after">
          <div class="story-label">🚀 After Mentorship</div>
          <div class="story-quote">${story.after}</div>
        </div>
        <div class="story-author">
          <div class="story-av">${story.av}</div>
          <div>
            <div class="story-author-name">${story.name}</div>
            <div class="story-author-meta">${story.meta}</div>
          </div>
        </div>
      </div>
    `;
    track.appendChild(slide);
  });

  // Build dots
  const prevBtn = document.getElementById('prev-story');
  const nextBtn = document.getElementById('next-story');

  const dotsWrap = document.createElement('div');
  dotsWrap.style.display = 'flex';dotsWrap.style.gap = '6px';
  STORIES.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = `carousel-dot${i === 0 ? ' active' : ''}`;
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
  nav.insertBefore(dotsWrap, nextBtn);

  prevBtn.addEventListener('click', () => goToSlide((currentSlide - 1 + STORIES.length) % STORIES.length));
  nextBtn.addEventListener('click', () => goToSlide((currentSlide + 1) % STORIES.length));
}

function setupCarousel() {
  carouselTimer = setInterval(() => {
    goToSlide((currentSlide + 1) % STORIES.length);
  }, 5000);
}

function goToSlide(idx) {
  currentSlide = idx;
  const slides = document.querySelectorAll('.story-slide');
  slides.forEach((s, i) => {
    s.style.transform = `translateX(${(i - idx) * 100}%)`;
    s.style.opacity = i === idx ? '1' : '0';
  });
  document.querySelectorAll('.carousel-dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
  });
}

// ─── SVG INDIA MAP: CITY PINS ─────────────────────────────────
function renderCityPins() {
  const pinsGroup = document.getElementById('city-pins');

  CITIES.forEach(city => {
    const r = city.tier === 1 ? 10 : city.tier === 2 ? 8 : 6;
    const outerR = r + 6;
    const delay = Math.random() * 2;

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', `city-pin${city.special ? ' special' : ''}`);
    g.setAttribute('data-tier', city.tier);
    g.setAttribute('data-city-id', city.id);
    g.setAttribute('transform', `translate(${city.cx},${city.cy})`);

    g.innerHTML = `
      <circle class="city-pin-outer" r="${outerR}" style="animation-delay:${delay}s;"/>
      <circle class="city-pin-inner" r="${r}"/>
      <circle class="city-pin-core" r="${r * 0.4}"/>
      ${city.tier <= 2 ? `<text class="city-label" y="${r + 14}">${city.name}</text>` : ''}
    `;

    g.addEventListener('mouseenter', (e) => showCityTooltip(city, e));
    g.addEventListener('mouseleave', hideCityTooltip);
    g.addEventListener('click', () => openCityModal(city.id));

    pinsGroup.appendChild(g);
  });
}

// ─── CITY TOOLTIP ─────────────────────────────────────────────
function setupCityTooltip() {
  const mapWrap = document.getElementById('map-canvas-wrap');
  mapWrap.addEventListener('mousemove', (e) => {
    const tooltip = document.getElementById('city-tooltip');
    if (!tooltip.classList.contains('show')) return;
    const rect = mapWrap.getBoundingClientRect();
    let x = e.clientX - rect.left + 16;
    let y = e.clientY - rect.top - 10;
    if (x + 220 > rect.width) x = e.clientX - rect.left - 226;
    tooltip.style.left = x + 'px';
    tooltip.style.top = y + 'px';
  });
}

function showCityTooltip(city, e) {
  const tooltip = document.getElementById('city-tooltip');
  tooltip.innerHTML = `
    <div class="tooltip-city">📍 ${city.name}</div>
    <div class="tooltip-row"><span>👥 Students</span><span>${city.students.toLocaleString('en-IN')}</span></div>
    <div class="tooltip-row"><span>💬 Sessions</span><span>${city.sessions.toLocaleString('en-IN')}</span></div>
    <div class="tooltip-row"><span>📚 Doubts Solved</span><span>${city.doubts.toLocaleString('en-IN')}</span></div>
    <div class="tooltip-row"><span>🏘️ Clubs</span><span>${city.clubs}</span></div>
    <div class="tooltip-row"><span>⭐ Karma</span><span>${city.karma.toLocaleString('en-IN')}</span></div>
    <div style="margin-top:10px;font-size:12px;font-weight:700;color:var(--orange-primary);">Click to view full city insights →</div>
  `;
  tooltip.classList.add('show');
}

function hideCityTooltip() {
  document.getElementById('city-tooltip').classList.remove('show');
}

// ─── LEADERBOARD ──────────────────────────────────────────────
function renderLeaderboard() {
  const container = document.getElementById('lb-cities-list');
  const rankEmojis = { 0:'🥇', 1:'🥈', 2:'🥉' };
  const rankClasses = { 0:'r1', 1:'r2', 2:'r3' };
  const growthPcts = ['+18%','+32%','+24%','+28%','+15%','+19%','+12%','+11%','+8%','+7%'];

  container.innerHTML = '';
  LB_ORDER.slice(0, 10).forEach((cityId, i) => {
    const city = CITIES.find(c => c.id === cityId);
    if (!city) return;
    const row = document.createElement('div');
    row.className = 'lb-city-row';
    row.innerHTML = `
      <div class="lb-city-rank ${rankClasses[i] || ''}">${rankEmojis[i] || (i+1)}</div>
      <div class="lb-city-info">
        <div class="lb-city-name">${city.name}</div>
        <div class="lb-city-count">${city.students.toLocaleString('en-IN')} students</div>
      </div>
      <div class="lb-city-trend">${growthPcts[i]}</div>
      <button class="lb-city-btn" onclick="openCityModal('${city.id}')">→</button>
    `;
    container.appendChild(row);
  });
}

// ─── ACTIVITY FEED ────────────────────────────────────────────
function renderActivityFeed() {
  const container = document.getElementById('activity-feed-inner');
  // Render twice for seamless infinite scroll
  const renderItems = () => ACTIVITY_EVENTS.map(ev => `
    <div class="activity-item">
      <div class="activity-dot">${ev.icon}</div>
      <div>
        <div class="activity-text">${ev.text}</div>
        <div class="activity-time">${ev.time}</div>
      </div>
    </div>
  `).join('');

  container.innerHTML = renderItems() + renderItems();
}

// ─── CITY MODAL ───────────────────────────────────────────────
function openCityModal(cityId) {
  const data = CITY_MODAL_DATA[cityId] || CITY_MODAL_DATA['saharanpur'];
  const overlay = document.getElementById('city-modal-overlay');

  document.getElementById('modal-city-name').textContent = data.name + ' 📍';
  document.getElementById('modal-city-sub').textContent = data.sub;

  // Stats
  document.getElementById('modal-stats-row').innerHTML = data.stats.map(s => `
    <div class="modal-stat">
      <div class="modal-stat-num">${s.num}</div>
      <div class="modal-stat-lbl">${s.icon} ${s.lbl}</div>
    </div>
  `).join('');

  // Clubs
  document.getElementById('modal-clubs').innerHTML = data.clubs.map(c => `
    <span class="modal-club-chip">${c}</span>
  `).join('');

  // Mentors
  document.getElementById('modal-mentors').innerHTML = data.mentors.map(m => `
    <div class="modal-mentor-chip">
      <div class="modal-mentor-av">${m.av}</div>
      <div>
        <div class="modal-mentor-name">${m.name}</div>
        <div class="modal-mentor-sub">${m.sub}</div>
      </div>
    </div>
  `).join('');

  // Growth bars
  const maxVal = Math.max(...data.growth);
  document.getElementById('growth-bars').innerHTML = data.growth.map((val, i) => `
    <div class="growth-bar-wrap">
      <div class="growth-bar" style="height:${Math.round((val/maxVal)*72)}px;opacity:${0.5 + (i/data.growth.length)*0.5};" data-val="${val}"></div>
      <div class="growth-bar-month">${['J','A','S','O','N','D','J','F','M','A','M','J'][i]}</div>
    </div>
  `).join('');

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  hideCityTooltip();
}

function closeCityModal() {
  document.getElementById('city-modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal on overlay click
document.getElementById('city-modal-overlay').addEventListener('click', function(e) {
  if (e.target === this) closeCityModal();
});

// ─── MENTOR BOOKING TOAST ─────────────────────────────────────
function showBookingToast(name, type = 'book') {
  const messages = {
    book: `📅 Booking session with ${name}… Opening calendar!`,
    view: `👤 Loading ${name}'s full profile & portfolio.`,
    question: `💬 Question box opened for ${name}. Type away!`
  };
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.style.cssText = `
    background:#fff;color:#2D2D2D;border-left:4px solid var(--orange-primary,#FF7A30);
    padding:14px 20px;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,0.12);
    font-family:var(--font);font-size:14px;font-weight:500;
    display:flex;align-items:center;gap:10px;max-width:340px;
    animation:slideInRight .35s cubic-bezier(0.25,0.8,0.25,1);
  `;
  toast.innerHTML = `<span style="font-size:18px;">🧡</span><span>${messages[type] || messages.book}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity='0';toast.style.transition='opacity 0.3s'; setTimeout(()=>toast.remove(),300); }, 3500);
}

// ─── KEYFRAME STYLES FOR TOAST ────────────────────────────────
const styleTag = document.createElement('style');
styleTag.textContent = `
  @keyframes slideInRight{from{opacity:0;transform:translateX(40px);}to{opacity:1;transform:translateX(0);}}
  @keyframes pinPulse{0%,100%{opacity:0.2;}50%{opacity:0.08;transform:scale(1.3);}}
  .city-pin{cursor:pointer;transition:transform .2s;}
  .city-pin:hover{transform:scale(1.25);}
  .city-pin:hover .city-pin-inner{fill:#E05F1B;}
`;
document.head.appendChild(styleTag);
