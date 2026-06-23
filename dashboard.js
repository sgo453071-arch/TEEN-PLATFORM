// --- STATE MANAGEMENT ---
let userProfile = {
  username: "Teen Explorer",
  avatar: "🦊",
  level: "3",
  karma: "120"
};
let bookedSessions = [];
let selectedSlotElement = null;
let uploadedFileObject = null;

// Call Timer Variables
let callTimerInterval = null;
let callDurationSeconds = 0;

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  loadProfile();
  loadSessions();
  updateUpcomingTimeline();
  setupDragAndDrop();
  
  // Set default booking date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateInput = document.getElementById("booking-date");
  if (dateInput) {
    dateInput.value = tomorrow.toISOString().split('T')[0];
    dateInput.min = new Date().toISOString().split('T')[0];
  }
});

// --- PROFILE LOADING ---
function loadProfile() {
  const storedName = localStorage.getItem("teen_username");
  const storedAvatar = localStorage.getItem("teen_avatar");
  const storedLevel = localStorage.getItem("teen_level");
  const storedKarma = localStorage.getItem("teen_karma");

  if (storedName) userProfile.username = storedName;
  if (storedAvatar) userProfile.avatar = storedAvatar;
  if (storedLevel) userProfile.level = storedLevel;
  if (storedKarma) userProfile.karma = storedKarma;

  // Render to UI
  document.getElementById("welcome-message").textContent = `Welcome back, ${userProfile.username} ✨`;
  document.getElementById("user-display-name").textContent = userProfile.username;
  document.getElementById("user-avatar-badge").textContent = userProfile.avatar;
  document.getElementById("user-level-badge").textContent = `Level ${userProfile.level} Companion 🌟`;
  document.getElementById("user-karma-badge").textContent = userProfile.karma;
}

// --- BOOKING LOGIC ---
function loadSessions() {
  const storedSessions = localStorage.getItem("booked_sessions");
  if (storedSessions) {
    bookedSessions = JSON.parse(storedSessions);
  } else {
    bookedSessions = [];
  }
}

function selectSlot(element) {
  if (selectedSlotElement) {
    selectedSlotElement.classList.remove("selected");
  }
  element.classList.add("selected");
  selectedSlotElement = element;
  document.getElementById("selected-timeslot").value = element.getAttribute("data-slot");
}

function updateBookingCategoryInfo(val) {
  // Can adapt slot listings or details based on chosen topic
}

function handleSessionSubmit(e) {
  e.preventDefault();
  
  const categorySelect = document.getElementById("booking-category");
  const dateInput = document.getElementById("booking-date");
  const slotVal = document.getElementById("selected-timeslot").value;

  if (!slotVal) {
    showToast("⚠️ Please select an available time slot.", "warning");
    return;
  }

  // Show loading spinner
  const submitBtnText = document.getElementById("booking-btn-text");
  const submitBtnSpinner = document.getElementById("booking-btn-spinner");
  const submitBtn = document.getElementById("booking-submit-btn");

  submitBtn.disabled = true;
  submitBtnText.style.display = "none";
  submitBtnSpinner.style.display = "inline-block";

  setTimeout(() => {
    // Session Object
    const newSession = {
      id: 'sess_' + Date.now(),
      category: categorySelect.options[categorySelect.selectedIndex].text,
      rawCategory: categorySelect.value,
      date: dateInput.value,
      time: slotVal
    };

    bookedSessions.push(newSession);
    localStorage.setItem("booked_sessions", JSON.stringify(bookedSessions));

    // Reset Spinner
    submitBtn.disabled = false;
    submitBtnText.style.display = "inline-block";
    submitBtnSpinner.style.display = "none";

    // Clean slot selection
    if (selectedSlotElement) {
      selectedSlotElement.classList.remove("selected");
      selectedSlotElement = null;
    }
    document.getElementById("selected-timeslot").value = "";

    // Award Karma Points for scheduling supportive care!
    awardKarma(15);
    
    // UI update
    updateUpcomingTimeline();
    showToast("🎉 Session booked successfully!", "success");
  }, 1200);
}

function cancelSession(sessionId) {
  bookedSessions = bookedSessions.filter(sess => sess.id !== sessionId);
  localStorage.setItem("booked_sessions", JSON.stringify(bookedSessions));
  
  updateUpcomingTimeline();
  showToast("💔 Session cancelled.", "info");
}

function updateUpcomingTimeline() {
  const container = document.getElementById("booked-sessions-container");
  const overviewTimeline = document.getElementById("overview-sessions-timeline");

  // Reset Containers
  container.innerHTML = "";
  overviewTimeline.innerHTML = "";

  if (bookedSessions.length === 0) {
    const emptyMsg = `<p class="empty-state">No upcoming sessions. Schedule one when you're ready.</p>`;
    container.innerHTML = emptyMsg;
    overviewTimeline.innerHTML = emptyMsg;
    return;
  }

  // Sort sessions by date
  bookedSessions.sort((a, b) => new Date(a.date) - new Date(b.date));

  bookedSessions.forEach(sess => {
    // Icon mapping
    let icon = "🎓";
    if (sess.rawCategory === 'stress') icon = "🧠";
    if (sess.rawCategory === 'tuition') icon = "📚";

    // Format date nicely
    const dateOptions = { month: 'short', day: 'numeric', year: 'numeric' };
    const formattedDate = new Date(sess.date).toLocaleDateString('en-US', dateOptions);

    const sessionMarkup = `
      <div class="session-item">
        <div class="session-details">
          <h4>${sess.category}</h4>
          <p><span>${icon}</span> ${formattedDate} &bull; ${sess.time}</p>
        </div>
        <button class="btn-cancel-session" onclick="cancelSession('${sess.id}')">Cancel</button>
      </div>
    `;

    container.innerHTML += sessionMarkup;
    
    // Overview widget shows same but with a mock "Join" button for premium interactions
    const overviewMarkup = `
      <div class="session-item">
        <div class="session-details">
          <h4>${sess.category}</h4>
          <p><span>${icon}</span> ${formattedDate} &bull; ${sess.time}</p>
        </div>
        <button class="btn btn-secondary" style="padding: 6px 12px; font-size: 12px; border-radius: 8px;" onclick="showToast('💬 Session room will open at the scheduled time.', 'info')">Join Room</button>
      </div>
    `;
    overviewTimeline.innerHTML += overviewMarkup;
  });
}

// --- DOUBT SOLVER HUB LOGIC ---
function triggerFileInput() {
  document.getElementById("doubt-file-input").click();
}

function handleFileSelect(e) {
  const file = e.target.files[0];
  if (!file) return;

  uploadedFileObject = file;
  
  // Show image preview card
  const previewCard = document.getElementById("file-preview-card");
  const previewFilename = document.getElementById("preview-filename");
  
  previewFilename.textContent = `📷 ${file.name} (${Math.round(file.size / 1024)} KB)`;
  previewCard.style.display = "flex";
  
  // Update upload text inside box
  document.getElementById("upload-text").textContent = "Image selected successfully!";
}

function removeUploadedFile() {
  uploadedFileObject = null;
  document.getElementById("doubt-file-input").value = "";
  document.getElementById("file-preview-card").style.display = "none";
  document.getElementById("upload-text").textContent = "Click or drag image file here (PNG, JPG)";
}

function setupDragAndDrop() {
  const dropZone = document.getElementById("upload-zone");
  
  ['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropZone.style.borderColor = "var(--orange-primary)";
      dropZone.style.backgroundColor = "var(--apricot-muted)";
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropZone.style.borderColor = "var(--border-grey)";
      dropZone.style.backgroundColor = "var(--bg-cream)";
    }, false);
  });

  dropZone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    
    if (files.length > 0) {
      document.getElementById("doubt-file-input").files = files;
      const eventMock = { target: { files: files } };
      handleFileSelect(eventMock);
    }
  }, false);
}

function handleDoubtSubmit(e) {
  e.preventDefault();
  const doubtTextVal = document.getElementById("doubt-text").value.trim();

  // Show solve spinner
  const btnText = document.getElementById("doubt-btn-text");
  const btnSpinner = document.getElementById("doubt-btn-spinner");
  const submitBtn = document.getElementById("doubt-submit-btn");

  submitBtn.disabled = true;
  btnText.style.display = "none";
  btnSpinner.style.display = "inline-block";

  setTimeout(() => {
    // Generate Custom Solution Box based on queries
    const solutionContainer = document.getElementById("solution-container");
    const lowerDoubt = doubtTextVal.toLowerCase();

    let stepsHTML = "";
    let solutionTitle = "Study Roadmap & Peer Response";

    if (lowerDoubt.includes("x") && (lowerDoubt.includes("=") || lowerDoubt.includes("solve"))) {
      solutionTitle = "Algebra Equation Solver";
      stepsHTML = `
        <div class="step-card">
          <div class="step-number">1</div>
          <div class="step-content">
            <h4>Isolate the Variable terms</h4>
            <p>Group all terms containing <code>x</code> on one side of the equation, and numeric values on the other side.</p>
          </div>
        </div>
        <div class="step-card">
          <div class="step-number">2</div>
          <div class="step-content">
            <h4>Simplify Arithmetic Expressions</h4>
            <p>Combine like terms. Subtract or add values. For example, if you have <code>2x + 10 = 26</code>, subtract 10 from both sides: <code>2x = 16</code>.</p>
          </div>
        </div>
        <div class="step-card">
          <div class="step-number">3</div>
          <div class="step-content">
            <h4>Solve for Variable (x)</h4>
            <p>Divide by the coefficient of <code>x</code>. For <code>2x = 16</code>, divide both sides by 2 to get <code>x = 8</code>.</p>
          </div>
        </div>
      `;
    } else if (lowerDoubt.includes("code") || lowerDoubt.includes("javascript") || lowerDoubt.includes("html") || lowerDoubt.includes("loop")) {
      solutionTitle = "Coding Logic Roadmap";
      stepsHTML = `
        <div class="step-card">
          <div class="step-number">1</div>
          <div class="step-content">
            <h4>Define Inputs & Setup Conditions</h4>
            <p>Make sure you declare your loops or conditional statements before running operations.</p>
            <code>for (let i = 0; i < n; i++) { ... }</code>
          </div>
        </div>
        <div class="step-card">
          <div class="step-number">2</div>
          <div class="step-content">
            <h4>Debug Loops & Scope</h4>
            <p>Always verify index limits to avoid infinite loops and scope leaks. Use <code>console.log()</code> to track loop states.</p>
          </div>
        </div>
      `;
    } else {
      solutionTitle = "General Concepts Breakdown";
      stepsHTML = `
        <div class="step-card">
          <div class="step-number">1</div>
          <div class="step-content">
            <h4>Understand Key Terms</h4>
            <p>Break your assignment into core conceptual queries. Define your glossary words first.</p>
          </div>
        </div>
        <div class="step-card">
          <div class="step-number">2</div>
          <div class="step-content">
            <h4>Gather Supporting Formulas/Laws</h4>
            <p>Recall the rules or theories governing this topic (Newton's laws, grammatical guidelines, rules of exponents, etc.) and map them to your question.</p>
          </div>
        </div>
      `;
    }

    const solutionMarkup = `
      <div class="solution-box">
        <div class="solution-header">
          <h3>${solutionTitle}</h3>
          <span>Resolved by Subject Coordinators &bull; Just now</span>
        </div>
        <div class="solution-steps">
          ${stepsHTML}
        </div>
      </div>
    `;

    solutionContainer.innerHTML = solutionMarkup;

    // Reset Spinner
    submitBtn.disabled = false;
    btnText.style.display = "inline-block";
    btnSpinner.style.display = "none";

    // Award Karma points for student study efforts!
    awardKarma(10);
    showToast("🚀 Roadmap generated! +10 Karma points.", "success");
    
    // Clear Input form
    document.getElementById("doubt-text").value = "";
    removeUploadedFile();

  }, 1500);
}

// --- HELPLINE DIRECTORY & DIALER ---
function startSimulatedCall(number, serviceName) {
  const overlay = document.getElementById("dialer-overlay");
  const displayNum = document.getElementById("dialer-display-num");
  const displayName = document.getElementById("dialer-display-name");
  const dialerStatus = document.getElementById("dialer-status");
  const callTimerElement = document.getElementById("call-timer");

  displayNum.textContent = number;
  displayName.textContent = serviceName;
  dialerStatus.textContent = "Connecting...";
  callTimerElement.textContent = "00:00";
  overlay.style.display = "flex";

  // Simulate dialing sound delay
  setTimeout(() => {
    dialerStatus.textContent = "Ringing...";
    
    setTimeout(() => {
      dialerStatus.textContent = "CONNECTED (ANONYMOUS)";
      startCallTimer();
    }, 1500);

  }, 1000);
}

function startCallTimer() {
  const callTimerElement = document.getElementById("call-timer");
  callDurationSeconds = 0;
  
  callTimerInterval = setInterval(() => {
    callDurationSeconds++;
    const mins = Math.floor(callDurationSeconds / 60).toString().padStart(2, '0');
    const secs = (callDurationSeconds % 60).toString().padStart(2, '0');
    callTimerElement.textContent = `${mins}:${secs}`;
  }, 1000);
}

function endSimulatedCall() {
  const dialerStatus = document.getElementById("dialer-status");
  const overlay = document.getElementById("dialer-overlay");

  dialerStatus.textContent = "Hanging Up...";
  clearInterval(callTimerInterval);
  
  setTimeout(() => {
    overlay.style.display = "none";
    showToast("📞 Call ended. We hope you are feeling supported.", "info");
  }, 800);
}

// --- UTILITY: SECTION SWITCHING ---
function switchSection(sectionId) {
  // Update sidebar active classes
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach(item => {
    item.classList.remove("active");
    if (item.getAttribute("href") === `#${sectionId}`) {
      item.classList.add("active");
    }
  });

  // Update section pane display
  const panes = document.querySelectorAll(".section-pane");
  panes.forEach(pane => {
    pane.classList.remove("active");
    if (pane.getAttribute("id") === `${sectionId}-section`) {
      pane.classList.add("active");
    }
  });
}

// --- UTILITY: AWARD KARMA ---
function awardKarma(points) {
  let curKarma = parseInt(userProfile.karma);
  curKarma += points;
  userProfile.karma = curKarma.toString();
  localStorage.setItem("teen_karma", userProfile.karma);
  document.getElementById("user-karma-badge").textContent = userProfile.karma;
}

// --- UTILITY: TOAST NOTIFICATIONS ---
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  
  const toast = document.createElement("div");
  toast.className = "toast";
  
  let icon = "✨";
  if (type === "warning") {
    icon = "⚠️";
    toast.style.borderLeftColor = "var(--danger-red)";
  } else if (type === "success") {
    icon = "🧡";
    toast.style.borderLeftColor = "var(--orange-primary)";
  } else if (type === "info") {
    icon = "📞";
    toast.style.borderLeftColor = "var(--text-grey)";
  }

  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Auto-remove toast after 4s
  setTimeout(() => {
    toast.style.animation = "slideInRight 0.35s reverse forwards";
    setTimeout(() => {
      toast.remove();
    }, 350);
  }, 4000);
}
