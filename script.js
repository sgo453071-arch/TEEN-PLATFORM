// --- GLOBAL STATE & CONFIG ---
let activeTopic = 'stress';
let selectedAvatar = '🦊';

// Pre-programmed chat response templates for the simulated Peer Chat
const chatReplies = {
  stress: [
    "I hear you. Stress and anxiety can feel super overwhelming, especially with everything going on. Take a deep breath with me. 🧡",
    "You're definitely not alone in feeling this way. Sometimes taking a quick 5-minute break to listen to music or walk around helps reset your mind. Have you tried doing that today?",
    "Remember, it's okay to feel overwhelmed. You don't have to carry it all yourself. Talking about it is a great first step. I'm right here listening.",
    "Try the 4-7-8 breathing method: inhale for 4s, hold for 7s, exhale for 8s. It really helps calm the nervous system down!"
  ],
  career: [
    "Career roadmaps can feel like a maze! What subjects or hobbies are you currently into? We can start from there. 🎓",
    "Don't stress too much about having your whole life figured out at 16 or 17. Most adults are still figuring it out! What's one field you find interesting?",
    "That makes complete sense. In the student dashboard, we have a booking widget where you can schedule a 1-on-1 session with college mentors. They're super friendly!",
    "It's all about small steps. Trying out a mini coding project, writing a short story, or doing a quick tutorial is a great way to test the waters."
  ],
  peer: [
    "Peer relationships and identity are complex. It takes a lot of courage to open up about this. 👥",
    "Remember, you deserve to be surrounded by people who respect you and make you feel safe. Never feel pressured to change who you are just to fit in.",
    "Family dynamics or friendship shifts are tough, but they also shape our boundaries. Have you talked to anyone else about this, or is this your first time sharing?",
    "It's totally okay to take a step back and set boundaries. Protecting your energy and peace is a superpower."
  ],
  doubt: [
    "Homework relief is here! 📚 Which subject is giving you trouble right now? (Math, Science, Coding...)",
    "Sometimes all it takes is breaking the problem down into smaller parts. If you paste your doubt in the dashboard solver, we can generate a step-by-step roadmap for you!",
    "Don't worry, everyone gets stuck. No question is silly. Ask away, or write down the formula you're trying to solve.",
    "For tough math or coding doubts, drawing a visual map of the inputs and outputs can make the solution click. Let's solve it together!"
  ],
  generic: [
    "Thanks for sharing that with me. I'm here to listen and help however I can. 🧡",
    "That's completely valid. Life moves fast, and having a safe space to pause and chat is super important.",
    "I'm glad you're talking about this. What do you think would make you feel a bit more supported right now?",
    "You're doing great, just by taking it day by day. Keep going!"
  ]
};

// Index tracking for replies to keep the conversation flowing
const replyCounters = {
  stress: 0,
  career: 0,
  peer: 0,
  doubt: 0,
  generic: 0
};

// --- DOM ELEMENTS & SETUP ---
document.addEventListener("DOMContentLoaded", () => {
  // Setup smooth scroll for nav links
  const links = document.querySelectorAll(".nav-links a, .hero-ctas a");
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  // Enter Dashboard actions
  const navDashboardBtn = document.getElementById("nav-dashboard-btn");
  if (navDashboardBtn) {
    navDashboardBtn.addEventListener("click", () => {
      const storedName = localStorage.getItem("teen_username");
      if (storedName) {
        redirectToDashboard();
      } else {
        const loginSection = document.getElementById("quick-login");
        if (loginSection) {
          loginSection.scrollIntoView({ behavior: "smooth" });
          document.getElementById("username-input").focus();
        }
      }
    });
  }

  // Pre-load saved username if it exists
  const storedName = localStorage.getItem("teen_username");
  if (storedName) {
    const usernameInput = document.getElementById("username-input");
    if (usernameInput) usernameInput.value = storedName;
  }
});

// --- AVATAR SELECTION ---
function selectAvatar(element) {
  // Remove selected class from all options
  document.querySelectorAll(".avatar-option").forEach(opt => {
    opt.classList.remove("selected");
  });
  // Add selected class to current
  element.classList.add("selected");
  selectedAvatar = element.getAttribute("data-avatar");
}

// --- PORTAL LOGIN / REGISTRATION ---
function handlePortalLogin(e) {
  e.preventDefault();
  const usernameInput = document.getElementById("username-input");
  const nickname = usernameInput.value.trim();

  if (nickname.length < 3) {
    alert("Please enter a nickname with at least 3 characters.");
    return;
  }

  // Save details to localStorage
  localStorage.setItem("teen_username", nickname);
  localStorage.setItem("teen_avatar", selectedAvatar);
  
  // Set gamified stats if not existing
  if (!localStorage.getItem("teen_level")) {
    localStorage.setItem("teen_level", "3");
  }
  if (!localStorage.getItem("teen_karma")) {
    localStorage.setItem("teen_karma", "120");
  }
  if (!localStorage.getItem("booked_sessions")) {
    localStorage.setItem("booked_sessions", JSON.stringify([]));
  }

  redirectToDashboard();
}

function redirectToDashboard() {
  // Add transition class to body
  document.body.classList.add("page-exit");
  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 500);
}

// --- SIMULATED CHAT LOGIC ---
function selectTopic(topic) {
  activeTopic = topic;
  
  // Update active pill styling
  const pills = document.querySelectorAll(".topic-pill");
  pills.forEach(pill => {
    pill.classList.remove("active");
    if (pill.textContent.toLowerCase().includes(topic === 'peer' ? 'peer' : topic === 'doubt' ? 'homework' : topic === 'career' ? 'career' : 'stress')) {
      pill.classList.add("active");
    }
  });

  // Change advisor avatar based on topic for extra flavor
  const advisorAvatar = document.querySelector(".advisor-avatar");
  const advisorName = document.getElementById("advisor-name");
  
  if (topic === 'stress') {
    advisorAvatar.textContent = "🦊";
    advisorName.textContent = "Alex (Peer Advisor)";
  } else if (topic === 'career') {
    advisorAvatar.textContent = "🦉";
    advisorName.textContent = "Jordan (Career Mentor)";
  } else if (topic === 'peer') {
    advisorAvatar.textContent = "🦄";
    advisorName.textContent = "Taylor (Support Guide)";
  } else if (topic === 'doubt') {
    advisorAvatar.textContent = "🐨";
    advisorName.textContent = "Sam (Subject Tutor)";
  }

  // Append advisor notification bubble
  const messagesContainer = document.getElementById("chat-messages-container");
  const topicNames = {
    stress: "Stress & Anxiety Relief",
    career: "Career & Academic Roadmap",
    peer: "Peer Relations & Identity",
    doubt: "Homework and Doubts Support"
  };

  const notification = document.createElement("div");
  notification.className = "message-bubble message-received";
  notification.style.backgroundColor = "var(--apricot-muted)";
  notification.style.fontSize = "13px";
  notification.style.alignSelf = "center";
  notification.style.color = "var(--orange-primary)";
  notification.style.fontWeight = "600";
  notification.style.border = "none";
  notification.style.maxWidth = "90%";
  notification.textContent = `Conversation topic switched to: ${topicNames[topic]}`;
  
  messagesContainer.appendChild(notification);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;

  // Trigger Advisor response automatically when switching topic
  showTypingAndReply();
}

function handleChatSubmit(e) {
  e.preventDefault();
  const inputField = document.getElementById("chat-input-field");
  const messageText = inputField.value.trim();

  if (messageText === "") return;

  // Display User Message
  appendMessage(messageText, "sent");
  inputField.value = "";

  // Trigger simulated Peer advisor reply
  showTypingAndReply(messageText);
}

function appendMessage(text, sender) {
  const messagesContainer = document.getElementById("chat-messages-container");
  const bubble = document.createElement("div");
  bubble.className = `message-bubble message-${sender === 'sent' ? 'sent' : 'received'}`;
  bubble.textContent = text;
  
  messagesContainer.appendChild(bubble);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingAndReply(userMessage = "") {
  const typingIndicator = document.getElementById("chat-typing-indicator");
  const messagesContainer = document.getElementById("chat-messages-container");

  // Show typing indicator
  typingIndicator.style.display = "flex";
  messagesContainer.scrollTop = messagesContainer.scrollHeight;

  // Determine reply delay based on text length (simulate human typing speed)
  const delay = Math.max(1000, Math.min(3000, (userMessage.length * 20)));

  setTimeout(() => {
    // Hide typing indicator
    typingIndicator.style.display = "none";

    // Determine reply content
    let replyText = "";
    
    // Check if the user message matches some simple keywords
    const lowerMsg = userMessage.toLowerCase();
    if (lowerMsg.includes("hello") || lowerMsg.includes("hi ") || lowerMsg.includes("hey")) {
      replyText = "Hey there! Glad you reached out. What's on your mind? 🧡";
    } else if (lowerMsg.includes("thank") || lowerMsg.includes("thanks")) {
      replyText = "Of course! I'm always here to help. You're doing great. 🌟";
    } else {
      // Pull next structured response from current active topic
      const replies = chatReplies[activeTopic] || chatReplies.generic;
      const index = replyCounters[activeTopic] % replies.length;
      replyText = replies[index];
      replyCounters[activeTopic]++;
    }

    appendMessage(replyText, "received");
  }, delay);
}
