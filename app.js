/**
 * Reasons Why I Love You — Card Flip Deck Application Logic
 */

// ==========================================================================
// APP LOCK CONFIGURATION
// Set DEMO_MODE = true to test the 10-second countdown on every page load.
// Set DEMO_MODE = false and set TARGET_UNLOCK_DATE to your desired unlock date.
// ==========================================================================
const DEMO_MODE = false; // Real timer active!
const TARGET_UNLOCK_DATE = "2026-08-01T09:00:00"; // Saturday, August 1, 2026 at 9:00 AM

// Initial Default Cards
const DEFAULT_CARDS = [
  {
    id: "card-1",
    title: "Holding My Pinkie While Walking",
    category: "Little Habits",
    icon: "🤙",
    reason: "How you always wrap your whole hand around my finger, especially my pinkie, while walking, gives me butterflies in my stomach and I love it",
    imageUrl: "assets/card1_image.png",
    color: "#4169e1",
    isLiked: false,
    isFlipped: false
  },
  {
    id: "card-2",
    title: "Shooting Your Shot",
    category: "Inside Jokes",
    icon: "😊",
    reason: "When you decided to shoot your shot on a mysterious stranger using the 'bible verse' and I quote, \"and nothing shall come between us ama niko jaba😂😂😂\"",
    imageUrl: "assets/card2_image.jpg",
    color: "#4169e1",
    isLiked: false,
    isFlipped: false
  },
  {
    id: "card-3",
    title: "Locs Salon Visit",
    category: "Favorite Memories",
    icon: "🥤",
    reason: "When I was stuck at the locs salon all day and I was exhausted and thirsty and somehow despite how tired you were or how much pain you were in you came to see me and keep me company and even bought me drinks🥹❤️",
    imageUrl: "assets/card3_image.jpg",
    color: "#4169e1",
    isLiked: false,
    isFlipped: false
  },
  {
    id: "card-4",
    title: "Njĩtagũo Wambui",
    category: "Inside Jokes",
    icon: "🤣",
    reason: "The way you always introduce yourself in kikuyu every single time just to mentally prepare me that your crazy side is coming up always has me on the floor 😂",
    imageUrl: "assets/card4_image.jpg",
    color: "#4169e1",
    isLiked: false,
    isFlipped: false
  },
  {
    id: "card-5",
    title: "How You Truly See Me",
    category: "Sweet Moments",
    icon: "❤️",
    reason: "The way you notice me...no see me, all my laughs, my silence, my anger, my worries... and you love and accept me as I am without any questions no matter how wierd or overwhelming I may be",
    imageUrl: "assets/card5_image.jpg",
    color: "#4169e1",
    isLiked: false,
    isFlipped: false
  },
  {
    id: "card-6",
    title: "Car Concerts",
    category: "Favorite Memories",
    icon: "🎵",
    reason: "When we drive around talking stories and we play music from either the speaker or our phones in the car and we have a blast singing our hearts out to the songs as we enjoy the drive giving me moments of pure peace and joy",
    imageUrl: "assets/card6_image.jpg",
    color: "#4169e1",
    isLiked: false,
    isFlipped: false
  },
  {
    id: "card-7",
    title: "Our Deep Midnight Conversations",
    category: "Favorite Memories",
    icon: "🌙",
    reason: "Those deep midnight conversations where we solve the mysteries of the universe, talk about our dreams, gossip with each other and lose all track of time during our special time of day where the world comes to a stop and it's just you an I.",
    imageUrl: "assets/card7_image.jpg",
    color: "#4169e1",
    isLiked: false,
    isFlipped: false
  },
  {
    id: "card-8",
    title: "Remembering Little Details",
    category: "Sweet Moments",
    icon: "⭐",
    reason: "How you surprise me by bringing up tiny details I mentioned no matter how long ago I said it. It shows how deeply you listen and how much you truly care.",
    imageUrl: "assets/card8_image.jpg",
    color: "#4169e1",
    isLiked: false,
    isFlipped: false
  },
  {
    id: "card-9",
    title: "The Spark in Your Eyes",
    category: "Little Habits",
    icon: "☀️",
    reason: "When you talk about something you're passionate about, your whole face lights up and your voice gets so excited. I could listen to you talk for hours.",
    imageUrl: "assets/card9_image.jpg",
    color: "#4169e1",
    isLiked: false,
    isFlipped: false
  },
  {
    id: "card-10",
    title: "My Safe Space",
    category: "Sweet Moments",
    icon: "❤️",
    reason: "Being able to be my authentic vulnerable self around you without any judgement or fear. You make me feel safe and loved for exactly who I am",
    imageUrl: "assets/card10_image.jpg",
    color: "#4169e1",
    isLiked: false,
    isFlipped: false
  },
  {
    id: "card-11",
    title: "Our First Roadtrip",
    category: "Favorite Memories",
    icon: "🚘",
    reason: "Driving down the road to Tigoni to the waterfalls park is a memory I will not soon forget. Just me, you and the endless road...it was such an amazing experience and one of my favourite memories with you❤️.",
    imageUrl: "assets/card11_image.jpg",
    color: "#4169e1",
    isLiked: false,
    isFlipped: false
  },
  {
    id: "card-12",
    title: "Simply Being You",
    category: "Sweet Moments",
    icon: "💖",
    reason: "Because every single day with you is better than the last. Life is infinitely brighter, warmer, and sweeter with you in it. You ,mama, are the love of my life, my special person and I vow to always love you and cherish you with all I am till death do us part❤️.",
    imageUrl: "assets/card12_image.jpg",
    color: "#4169e1",
    isLiked: false,
    isFlipped: false
  }
];

// App State
let cards = [];
let currentFilter = "all";
let searchQuery = "";
let cardStyle = "polaroid"; // "polaroid" or "playing"
let soundEnabled = true;
let currentZoomedCardId = null;

// Web Audio Synthesizer
class SoundEffects {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
  }

  playFlip() {
    if (!soundEnabled) return;
    this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, this.ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }

  playHeart() {
    if (!soundEnabled) return;
    this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, this.ctx.currentTime); // C5
    osc.frequency.setValueAtTime(659.25, this.ctx.currentTime + 0.08); // E5

    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.25);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.25);
  }

  playCompletion() {
    if (!soundEnabled) return;
    this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.1);

      gain.gain.setValueAtTime(0.2, this.ctx.currentTime + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + idx * 0.1 + 0.4);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + idx * 0.1);
      osc.stop(this.ctx.currentTime + idx * 0.1 + 0.4);
    });
  }
}

const audioFX = new SoundEffects();

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
  loadCards();
  setupEventListeners();
  initParticleCanvas();
  checkLockStatus();
  render();
});

// Storage Operations
function loadCards() {
  const saved = localStorage.getItem("reasons_love_cards");
  if (saved) {
    try {
      cards = JSON.parse(saved);
      // Auto-sync default cards so changes in DEFAULT_CARDS always reflect on user side
      DEFAULT_CARDS.forEach(defCard => {
        const existing = cards.find(c => c.id === defCard.id);
        if (existing) {
          existing.title = defCard.title;
          existing.reason = defCard.reason;
          existing.icon = defCard.icon;
          existing.imageUrl = defCard.imageUrl;
          existing.category = defCard.category;
          existing.color = defCard.color;
        }
      });
      saveCards();
    } catch (e) {
      cards = [...DEFAULT_CARDS];
    }
  } else {
    cards = [...DEFAULT_CARDS];
    saveCards();
  }

  const savedStyle = localStorage.getItem("reasons_love_style");
  if (savedStyle) cardStyle = savedStyle;
}

function saveCards() {
  localStorage.setItem("reasons_love_cards", JSON.stringify(cards));
  localStorage.setItem("reasons_love_style", cardStyle);
}

// Render Logic
function render() {
  const grid = document.getElementById("deckGrid");
  const emptyState = document.getElementById("emptyState");

  // Filter cards
  let filtered = cards.filter(card => {
    // Category filter
    if (currentFilter === "Favorites" && !card.isLiked) return false;
    if (currentFilter !== "all" && currentFilter !== "Favorites" && card.category !== currentFilter) return false;

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const titleMatch = card.title.toLowerCase().includes(q);
      const reasonMatch = card.reason.toLowerCase().includes(q);
      const catMatch = card.category.toLowerCase().includes(q);
      if (!titleMatch && !reasonMatch && !catMatch) return false;
    }

    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
    grid.innerHTML = filtered.map((card, idx) => createCardHTML(card, idx)).join("");
  }

  updateProgress();
  if (window.lucide) window.lucide.createIcons();
}

// Generate Card HTML based on current style
function createCardHTML(card, index) {
  const flippedClass = card.isFlipped ? "is-flipped" : "";
  const likedClass = card.isLiked ? "liked" : "";
  const styleClass = cardStyle === "polaroid" ? "polaroid-style" : "playing-style";

  if (cardStyle === "polaroid") {
    return `
      <div class="card-container ${styleClass} ${flippedClass}" data-id="${card.id}" onclick="handleCardClick('${card.id}')">
        <div class="card-actions-overlay">
          <button class="card-act-btn" onclick="event.stopPropagation(); zoomCard('${card.id}')" title="Zoom"><i data-lucide="maximize-2"></i></button>
          <button class="card-act-btn" onclick="event.stopPropagation(); editCard('${card.id}')" title="Edit"><i data-lucide="edit-3"></i></button>
          <button class="card-act-btn" onclick="event.stopPropagation(); deleteCard('${card.id}')" title="Delete"><i data-lucide="trash-2"></i></button>
        </div>
        <div class="card-inner">
          <!-- FRONT -->
          <div class="card-front">
            <div class="polaroid-washi"></div>
            <div class="polaroid-photo" style="background-image: url('${card.imageUrl}')">
              <div class="polaroid-photo-overlay"></div>
              <span class="polaroid-badge">${card.category}</span>
              <div class="polaroid-icon-center">${card.icon || "❤️"}</div>
            </div>
            <div class="polaroid-caption">
              <h3>${card.title}</h3>
            </div>
          </div>
          <!-- BACK -->
          <div class="card-back">
            <div class="polaroid-back-header">
              <span class="polaroid-number">Reason #${index + 1}</span>
              <button class="polaroid-heart-btn ${likedClass}" onclick="event.stopPropagation(); toggleLike('${card.id}')">
                <i data-lucide="heart" fill="${card.isLiked ? '#e84393' : 'none'}"></i>
              </button>
            </div>
            <div class="polaroid-message">
              <p>${card.reason}</p>
            </div>
            <div class="polaroid-footer">
              Forever & Always ❤️
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    // Playing Card Style
    const suits = ["♥", "♦", "♠", "♣"];
    const suit = suits[index % suits.length];
    return `
      <div class="card-container ${styleClass} ${flippedClass}" data-id="${card.id}" onclick="handleCardClick('${card.id}')">
        <div class="card-actions-overlay">
          <button class="card-act-btn" onclick="event.stopPropagation(); zoomCard('${card.id}')" title="Zoom"><i data-lucide="maximize-2"></i></button>
          <button class="card-act-btn" onclick="event.stopPropagation(); editCard('${card.id}')" title="Edit"><i data-lucide="edit-3"></i></button>
          <button class="card-act-btn" onclick="event.stopPropagation(); deleteCard('${card.id}')" title="Delete"><i data-lucide="trash-2"></i></button>
        </div>
        <div class="card-inner">
          <!-- FRONT -->
          <div class="card-front">
            <div class="playing-corner top-left">
              <span class="playing-val">${index + 1}</span>
              <span class="playing-suit">${suit}</span>
            </div>
            <div class="playing-center">
              <div class="playing-icon-large">${card.icon || "❤️"}</div>
              <h3 class="playing-title">${card.title}</h3>
              <span class="badge">${card.category}</span>
            </div>
            <div class="playing-corner bottom-right">
              <span class="playing-val">${index + 1}</span>
              <span class="playing-suit">${suit}</span>
            </div>
          </div>
          <!-- BACK -->
          <div class="card-back">
            <div class="playing-back-title">
              Reason #${index + 1} — ${card.title}
            </div>
            <div class="playing-back-text">
              <p>${card.reason}</p>
            </div>
            <div class="polaroid-back-header" style="border-top: 1px solid var(--panel-border); padding-top: 10px;">
              <span style="font-size: 0.85rem; color: var(--accent-gold);">${card.category}</span>
              <button class="polaroid-heart-btn ${likedClass}" onclick="event.stopPropagation(); toggleLike('${card.id}')">
                <i data-lucide="heart" fill="${card.isLiked ? '#e84393' : 'none'}"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

// Card Actions
function handleCardClick(id) {
  const card = cards.find(c => c.id === id);
  if (!card) return;

  const wasFlipped = card.isFlipped;
  card.isFlipped = !card.isFlipped;
  saveCards();

  audioFX.playFlip();

  // Find DOM element & update class directly for 60fps animation
  const el = document.querySelector(`.card-container[data-id="${id}"]`);
  if (el) {
    if (card.isFlipped) el.classList.add("is-flipped");
    else el.classList.remove("is-flipped");
  }

  updateProgress();

  // Check if all flipped
  if (!wasFlipped && cards.every(c => c.isFlipped)) {
    setTimeout(() => {
      audioFX.playCompletion();
      triggerConfetti();
    }, 500);
  }
}

function toggleLike(id) {
  const card = cards.find(c => c.id === id);
  if (!card) return;

  card.isLiked = !card.isLiked;
  saveCards();
  if (card.isLiked) audioFX.playHeart();
  render();
}

function updateProgress() {
  const total = cards.length;
  const flippedCount = cards.filter(c => c.isFlipped).length;
  const percent = total > 0 ? Math.round((flippedCount / total) * 100) : 0;

  const textEl = document.getElementById("progressText");
  const fillEl = document.getElementById("progressBarFill");

  if (textEl) textEl.textContent = `${flippedCount} of ${total} Unlocked (${percent}%)`;
  if (fillEl) fillEl.style.width = `${percent}%`;
}

// Event Listeners Setup
function setupEventListeners() {
  // Category Filters
  document.getElementById("categoryFilters").addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;

    document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    currentFilter = chip.dataset.category;
    render();
  });

  // Style Toggle
  document.getElementById("stylePolaroid").addEventListener("click", () => setCardStyle("polaroid"));
  document.getElementById("stylePlaying").addEventListener("click", () => setCardStyle("playing"));

  // Search Input
  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearSearch");

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    if (searchQuery) clearBtn.classList.remove("hidden");
    else clearBtn.classList.add("hidden");
    render();
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearBtn.classList.add("hidden");
    render();
  });

  // Action Buttons
  document.getElementById("surpriseBtn").addEventListener("click", surpriseMe);
  document.getElementById("shuffleBtn").addEventListener("click", shuffleDeck);
  document.getElementById("flipAllBtn").addEventListener("click", toggleFlipAll);
  document.getElementById("soundToggle").addEventListener("click", toggleSound);

  // Modal Controls
  document.getElementById("addCardBtn").addEventListener("click", openAddModal);
  document.getElementById("closeCardModal").addEventListener("click", closeFormModal);
  document.getElementById("cancelCardForm").addEventListener("click", closeFormModal);
  document.getElementById("cardForm").addEventListener("submit", handleFormSubmit);

  document.getElementById("closeZoomModal").addEventListener("click", closeZoomModal);
  document.getElementById("zoomPrevBtn").addEventListener("click", () => navigateZoom(-1));
  document.getElementById("zoomNextBtn").addEventListener("click", () => navigateZoom(1));
  document.getElementById("zoomHeartBtn").addEventListener("click", () => {
    if (currentZoomedCardId) {
      toggleLike(currentZoomedCardId);
      updateZoomModal();
    }
  });

  document.getElementById("resetFiltersBtn")?.addEventListener("click", () => {
    currentFilter = "all";
    searchQuery = "";
    document.getElementById("searchInput").value = "";
    document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
    document.querySelector('.filter-chip[data-category="all"]').classList.add("active");
    render();
  });

  // Lock system event listeners
  document.getElementById("lockNowBtn")?.addEventListener("click", showLockScreenNow);
  document.getElementById("lockSettingsBtn")?.addEventListener("click", openLockModal);
  document.getElementById("closeLockModal")?.addEventListener("click", closeLockModal);
  document.getElementById("cancelLockForm")?.addEventListener("click", closeLockModal);
  document.getElementById("lockForm")?.addEventListener("submit", handleLockFormSubmit);
  document.getElementById("bypassLockLink")?.addEventListener("click", bypassLock);
  document.querySelector(".lock-title")?.addEventListener("dblclick", openLockModal);
  document.querySelector(".lock-icon-container")?.addEventListener("dblclick", openLockModal);
}

function setCardStyle(style) {
  cardStyle = style;
  document.getElementById("stylePolaroid").classList.toggle("active", style === "polaroid");
  document.getElementById("stylePlaying").classList.toggle("active", style === "playing");
  saveCards();
  render();
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  const icon = document.getElementById("soundIcon");
  if (soundEnabled) {
    icon.setAttribute("data-lucide", "volume-2");
  } else {
    icon.setAttribute("data-lucide", "volume-x");
  }
  if (window.lucide) window.lucide.createIcons();
}

function shuffleDeck() {
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  saveCards();
  render();
}

function surpriseMe() {
  const unflipped = cards.filter(c => !c.isFlipped);
  const pool = unflipped.length > 0 ? unflipped : cards;
  const chosen = pool[Math.floor(Math.random() * pool.length)];

  if (chosen) {
    zoomCard(chosen.id);
    if (!chosen.isFlipped) handleCardClick(chosen.id);
  }
}

function toggleFlipAll() {
  const anyUnflipped = cards.some(c => !c.isFlipped);
  cards.forEach(c => c.isFlipped = anyUnflipped);
  saveCards();
  audioFX.playFlip();
  render();
  if (anyUnflipped) triggerConfetti();
}

// Modal Form Operations
function openAddModal() {
  document.getElementById("modalTitle").textContent = "Add New Reason Why I Love You";
  document.getElementById("cardId").value = "";
  document.getElementById("cardForm").reset();
  document.getElementById("cardModal").classList.remove("hidden");
}

function editCard(id) {
  const card = cards.find(c => c.id === id);
  if (!card) return;

  document.getElementById("modalTitle").textContent = "Edit Reason";
  document.getElementById("cardId").value = card.id;
  document.getElementById("formTitle").value = card.title;
  document.getElementById("formCategory").value = card.category;
  document.getElementById("formReason").value = card.reason;
  document.getElementById("formImageUrl").value = card.imageUrl || "";
  document.getElementById("formColor").value = card.color || "#fd79a8";

  document.getElementById("cardModal").classList.remove("hidden");
}

function deleteCard(id) {
  if (confirm("Are you sure you want to remove this reason card?")) {
    cards = cards.filter(c => c.id !== id);
    saveCards();
    render();
  }
}

function closeFormModal() {
  document.getElementById("cardModal").classList.add("hidden");
}

function handleFormSubmit(e) {
  e.preventDefault();

  const id = document.getElementById("cardId").value;
  const title = document.getElementById("formTitle").value;
  const category = document.getElementById("formCategory").value;
  const reason = document.getElementById("formReason").value;
  const imageUrl = document.getElementById("formImageUrl").value || "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=600&q=80";
  const color = document.getElementById("formColor").value;
  const iconVal = document.getElementById("formIcon").value;

  const iconMap = {
    heart: "❤️", coffee: "☕", sparkles: "✨", smile: "😊",
    music: "🎵", moon: "🌙", sun: "☀️", star: "⭐"
  };

  if (id) {
    const card = cards.find(c => c.id === id);
    if (card) {
      card.title = title;
      card.category = category;
      card.reason = reason;
      card.imageUrl = imageUrl;
      card.color = color;
      card.icon = iconMap[iconVal] || "❤️";
    }
  } else {
    const newCard = {
      id: "card-" + Date.now(),
      title,
      category,
      reason,
      imageUrl,
      color,
      icon: iconMap[iconVal] || "❤️",
      isLiked: false,
      isFlipped: true
    };
    cards.unshift(newCard);
    triggerConfetti();
  }

  saveCards();
  closeFormModal();
  render();
}

// Zoom View Modal
function zoomCard(id) {
  currentZoomedCardId = id;
  updateZoomModal();
  document.getElementById("zoomModal").classList.remove("hidden");
}

function closeZoomModal() {
  document.getElementById("zoomModal").classList.add("hidden");
}

function updateZoomModal() {
  const card = cards.find(c => c.id === currentZoomedCardId);
  if (!card) return;

  const wrapper = document.getElementById("zoomCardWrapper");
  wrapper.innerHTML = createCardHTML(card, cards.indexOf(card));

  const heartText = document.getElementById("zoomHeartText");
  if (heartText) heartText.textContent = card.isLiked ? "Loved!" : "Love This";

  if (window.lucide) window.lucide.createIcons();
}

function navigateZoom(direction) {
  const idx = cards.findIndex(c => c.id === currentZoomedCardId);
  if (idx === -1) return;

  let nextIdx = idx + direction;
  if (nextIdx < 0) nextIdx = cards.length - 1;
  if (nextIdx >= cards.length) nextIdx = 0;

  currentZoomedCardId = cards[nextIdx].id;
  updateZoomModal();
}

// Particle & Confetti Canvas Engine
function initParticleCanvas() {
  const canvas = document.getElementById("particleCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = 25;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 12 + 6,
      speedY: Math.random() * 0.6 + 0.2,
      speedX: Math.sin(Math.random() * Math.PI * 2) * 0.4,
      opacity: Math.random() * 0.5 + 0.2,
      color: ["#4169e1", "#00b0ff", "#74b9ff", "#a29bfe"][Math.floor(Math.random() * 4)]
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.y -= p.speedY;
      p.x += Math.sin(p.y * 0.01) * p.speedX;

      if (p.y < -20) {
        p.y = height + 20;
        p.x = Math.random() * width;
      }

      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.font = `${p.size}px sans-serif`;
      ctx.fillText("♥", p.x, p.y);
      ctx.restore();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

function triggerConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confetti = [];
  const colors = ["#4169e1", "#1e40af", "#00d2ff", "#8ab4f8", "#3a86ff", "#a29bfe"];

  for (let i = 0; i < 100; i++) {
    confetti.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.7) * 18,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
      decay: Math.random() * 0.02 + 0.015
    });
  }

  function updateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let active = false;
    confetti.forEach(p => {
      if (p.life > 0) {
        active = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.4; // gravity
        p.life -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        ctx.restore();
      }
    });

    if (active) requestAnimationFrame(updateConfetti);
  }

  updateConfetti();
}

// Fireworks Animation Engine
function triggerFireworks() {
  const canvas = document.getElementById("fireworksCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ["#4169e1", "#00d2ff", "#8ab4f8", "#ff7675", "#fdcb6e", "#ffffff", "#3a86ff"];

  function createFirework(x, y) {
    const particleCount = 70 + Math.floor(Math.random() * 40);
    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 / particleCount) * i + Math.random() * 0.2;
      const speed = Math.random() * 9 + 2;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 4 + 2,
        life: 1,
        decay: Math.random() * 0.02 + 0.012
      });
    }
  }

  // Launch a multi-stage barrage of fireworks across the screen
  const w = canvas.width;
  const h = canvas.height;

  createFirework(w * 0.3, h * 0.4);
  setTimeout(() => createFirework(w * 0.7, h * 0.35), 200);
  setTimeout(() => createFirework(w * 0.5, h * 0.25), 450);
  setTimeout(() => createFirework(w * 0.2, h * 0.5), 700);
  setTimeout(() => createFirework(w * 0.8, h * 0.45), 950);

  function animate() {
    ctx.fillStyle = "rgba(10, 17, 40, 0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let active = false;
    particles.forEach(p => {
      if (p.life > 0) {
        active = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08; // gravity
        p.vx *= 0.98;
        p.life -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    });

    if (active) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animate();
}

// Lock System Logic
let lockInterval = null;

function checkLockStatus() {
  const overlay = document.getElementById("lockScreenOverlay");
  const msgDisplay = document.getElementById("lockMessageDisplay");
  const message = localStorage.getItem("love_lock_message") || "This special deck is sealed. A little patience is all you need... enjoy this beautiful masterpiece.";

  if (DEMO_MODE) {
    // Demo Mode: Always launch a fresh 10-second countdown on every page load
    const demoTarget = Date.now() + 10 * 1000;
    if (overlay) overlay.classList.remove("hidden");
    if (msgDisplay) msgDisplay.textContent = message;
    if (lockInterval) clearInterval(lockInterval);

    updateLockCountdown(demoTarget);
    lockInterval = setInterval(() => updateLockCountdown(demoTarget), 1000);
    return true;
  }

  // Real Production Mode
  let targetTime = new Date(TARGET_UNLOCK_DATE).getTime();
  const savedTarget = localStorage.getItem("love_lock_target");
  if (savedTarget) targetTime = parseInt(savedTarget, 10);

  const now = Date.now();

  if (now < targetTime) {
    localStorage.removeItem("love_deck_permanently_unlocked");
    if (overlay) overlay.classList.remove("hidden");
    if (msgDisplay) msgDisplay.textContent = message;
    if (lockInterval) clearInterval(lockInterval);

    updateLockCountdown(targetTime);
    lockInterval = setInterval(() => updateLockCountdown(targetTime), 1000);
    return true;
  } else {
    // Timer expired! Unlock permanently
    unlockApp();
    return false;
  }
}

function updateLockCountdown(targetTime) {
  const now = Date.now();
  const diff = targetTime - now;

  if (diff <= 0) {
    unlockApp();
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  const dEl = document.getElementById("countdownDays");
  const hEl = document.getElementById("countdownHours");
  const mEl = document.getElementById("countdownMinutes");
  const sEl = document.getElementById("countdownSeconds");

  if (dEl) dEl.textContent = String(days).padStart(2, "0");
  if (hEl) hEl.textContent = String(hours).padStart(2, "0");
  if (mEl) mEl.textContent = String(minutes).padStart(2, "0");
  if (sEl) sEl.textContent = String(seconds).padStart(2, "0");
}

function unlockApp() {
  if (lockInterval) {
    clearInterval(lockInterval);
    lockInterval = null;
  }

  // Set flag so it will NEVER lock again!
  localStorage.setItem("love_deck_permanently_unlocked", "true");
  localStorage.removeItem("love_lock_target");

  const overlay = document.getElementById("lockScreenOverlay");
  if (overlay) {
    overlay.style.transition = "opacity 0.8s ease";
    overlay.style.opacity = "0";
    setTimeout(() => {
      overlay.classList.add("hidden");
      overlay.style.opacity = "";
      overlay.style.transition = "";
    }, 800);
  }

  // Play celebration audio, confetti & fireworks!
  setTimeout(() => {
    audioFX.playCompletion();
    triggerConfetti();
    triggerFireworks();
  }, 100);
}

function openLockModal() {
  document.getElementById("lockForm").reset();

  const now = new Date();
  now.setDate(now.getDate() + 1);
  const tomorrowStr = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  document.getElementById("lockDateTime").value = tomorrowStr;

  document.getElementById("lockConfigModal").classList.remove("hidden");
}

function closeLockModal() {
  document.getElementById("lockConfigModal").classList.add("hidden");
}

function handleLockFormSubmit(e) {
  e.preventDefault();

  const dateTimeVal = document.getElementById("lockDateTime").value;
  const messageVal = document.getElementById("lockMessageInput").value || "This special deck is sealed. A little patience is a beautiful thing...";
  const passcodeVal = document.getElementById("lockPasscodeInput").value || "love";

  const targetTime = new Date(dateTimeVal).getTime();
  const now = Date.now();

  if (isNaN(targetTime) || targetTime <= now) {
    alert("Please select a valid date and time in the future!");
    return;
  }

  // Reset permanent unlock state and set new target
  localStorage.removeItem("love_deck_permanently_unlocked");
  localStorage.setItem("love_lock_target", targetTime.toString());
  localStorage.setItem("love_lock_message", messageVal);
  localStorage.setItem("love_lock_passcode", passcodeVal);

  closeLockModal();
  checkLockStatus();
}

function bypassLock() {
  const savedPasscode = localStorage.getItem("love_lock_passcode") || "love";
  const entered = prompt("Enter creator bypass passcode:");

  if (entered !== null) {
    if (entered === savedPasscode) {
      alert("Creator bypass successful. App unlocked!");
      unlockApp();
    } else {
      alert("Incorrect passcode!");
    }
  }
}

function showLockScreenNow() {
  const overlay = document.getElementById("lockScreenOverlay");
  const msgDisplay = document.getElementById("lockMessageDisplay");
  const message = localStorage.getItem("love_lock_message") || "This special deck is sealed. A little patience is all you need... enjoy this beautiful masterpiece.";

  localStorage.removeItem("love_deck_permanently_unlocked");
  const demoTarget = Date.now() + 10 * 1000;

  if (overlay) overlay.classList.remove("hidden");
  if (msgDisplay) msgDisplay.textContent = message;
  if (lockInterval) clearInterval(lockInterval);

  updateLockCountdown(demoTarget);
  lockInterval = setInterval(() => updateLockCountdown(demoTarget), 1000);
}
