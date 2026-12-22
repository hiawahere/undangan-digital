/* ============================================================
   CONFIGURABLE WEDDING DATA
   Ubah data di bawah ini untuk menyesuaikan undangan Anda
   ============================================================ */
const INVITATION_CONFIG = {
  bride: "Fernanda",
  groom: "Josue",
  // Target tanggal acara (WIB) untuk hitung mundur & kalender otomatis
  weddingDateISO: "2027-10-23T14:30:00+07:00",
  year: 2027,
  monthIndex: 9, // 0 = Jan ... 9 = Okt
  dayNumber: 23,
  monthUpper: "OKTOBER",
  dayNameUpper: "SABTU",
  venueTime: "14.30 WIB",
  venueName: "Casa Hacienda<br />Manzana Verde",
  venueAddress: "Jl. Raya Botanical Garden No. 220,<br />Jakarta Selatan",
  mapsUrl: "https://maps.google.com/?q=Jakarta+Selatan",
  bankName: "BANK CENTRAL ASIA (BCA)",
  bankNumber: "1234 5678 9012",
  bankHolder: "A/N FERNANDA & JOSUE",
  rsvpDeadline: "Mohon konfirmasi kehadiran Anda<br />sebelum tanggal 07 Oktober 2027",
  // Kosongkan string jika ingin memakai melodi piano/music-box bawaan (tanpa file MP3 eksternal)
  musicUrl: "",
  trackTitle: "Serenade in Olive — Music Box",
};

const STORAGE_KEY = "undangan_rsvp_wishes_v1";

/* ============================================================
   BIND CONFIG DATA & URL GUEST PARAMETER (?to=Nama+Tamu)
   ============================================================ */
function hydrateContent() {
  const coupleUpper = `${INVITATION_CONFIG.bride.toUpperCase()} & ${INVITATION_CONFIG.groom.toUpperCase()}`;
  const coupleScript = `${INVITATION_CONFIG.bride} & ${INVITATION_CONFIG.groom}`;
  const monthYearUpper = `${INVITATION_CONFIG.monthUpper} ${INVITATION_CONFIG.year}`;
  const displayDateShort = `${String(INVITATION_CONFIG.dayNumber).padStart(2, "0")} . ${String(INVITATION_CONFIG.monthIndex + 1).padStart(2, "0")} . ${INVITATION_CONFIG.year}`;

  const map = {
    coupleUpper,
    coupleScript,
    bride: INVITATION_CONFIG.bride,
    groom: INVITATION_CONFIG.groom,
    monthUpper: INVITATION_CONFIG.monthUpper,
    monthYearUpper,
    dayNameUpper: INVITATION_CONFIG.dayNameUpper,
    dayNumber: String(INVITATION_CONFIG.dayNumber),
    year: String(INVITATION_CONFIG.year),
    displayDateShort,
    venueTime: INVITATION_CONFIG.venueTime,
    venueName: INVITATION_CONFIG.venueName,
    venueAddress: INVITATION_CONFIG.venueAddress,
    bankName: INVITATION_CONFIG.bankName,
    bankNumber: INVITATION_CONFIG.bankNumber,
    bankHolder: INVITATION_CONFIG.bankHolder,
    rsvpDeadline: INVITATION_CONFIG.rsvpDeadline,
  };

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (map[key] !== undefined) {
      el.innerHTML = map[key];
    }
  });

  const mapsLink = document.getElementById("mapsLink");
  if (mapsLink) mapsLink.href = INVITATION_CONFIG.mapsUrl;

  const trackEl = document.getElementById("trackTitle");
  if (trackEl) trackEl.textContent = INVITATION_CONFIG.trackTitle;

  // Support personalized guest name via ?to=Budi+Santoso
  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to") || params.get("tamu");
  if (guest) {
    const cleanGuest = guest.trim().slice(0, 60);
    const guestEl = document.getElementById("openingGuest");
    if (guestEl) guestEl.textContent = `Kepada Yth. ${cleanGuest}`;
    const rsvpName = document.getElementById("rsvpName");
    if (rsvpName) rsvpName.value = cleanGuest;
  }
}

/* ============================================================
   DYNAMIC CALENDAR GENERATOR (MON-SUN)
   ============================================================ */
function buildCalendar() {
  const grid = document.getElementById("calendarGrid");
  if (!grid) return;

  const dows = ["SEN", "SEL", "RAB", "KAM", "JUM", "SAB", "MIN"];
  grid.innerHTML = "";
  dows.forEach((d) => {
    const el = document.createElement("div");
    el.className = "cal-dow";
    el.textContent = d;
    grid.appendChild(el);
  });

  const { year, monthIndex, dayNumber } = INVITATION_CONFIG;
  const firstDay = new Date(year, monthIndex, 1).getDay(); // 0=Sun..6=Sat
  const offset = (firstDay + 6) % 7; // Convert to Mon=0..Sun=6
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  for (let i = 0; i < offset; i++) {
    const empty = document.createElement("div");
    empty.className = "cal-cell";
    grid.appendChild(empty);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement("div");
    cell.className = "cal-cell";
    if (day === dayNumber) {
      cell.classList.add("is-wedding");
      cell.innerHTML = `
        <svg class="cal-heart-ring" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
          <path d="M14 24s-8.5-5.2-10-10.2C2.8 9.9 5.3 6.5 8.8 6.5c2.1 0 3.9 1.1 5.2 2.9 1.3-1.8 3.1-2.9 5.2-2.9 3.5 0 6 3.4 4.8 7.3C22.5 18.8 14 24 14 24z" />
        </svg>
        <span style="position:relative;z-index:1;">${day}</span>
      `;
    } else {
      cell.textContent = String(day);
    }
    grid.appendChild(cell);
  }
}

/* ============================================================
   LIVE COUNTDOWN TIMER
   ============================================================ */
function startCountdown() {
  const target = new Date(INVITATION_CONFIG.weddingDateISO).getTime();
  const els = {
    days: document.getElementById("cdDays"),
    hours: document.getElementById("cdHours"),
    minutes: document.getElementById("cdMinutes"),
    seconds: document.getElementById("cdSeconds"),
  };

  let prevSec = "";

  function update() {
    const now = Date.now();
    const diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const sDays = String(days).padStart(2, "0");
    const sHours = String(hours).padStart(2, "0");
    const sMin = String(minutes).padStart(2, "0");
    const sSec = String(seconds).padStart(2, "0");

    if (els.days) els.days.textContent = sDays;
    if (els.hours) els.hours.textContent = sHours;
    if (els.minutes) els.minutes.textContent = sMin;
    if (els.seconds) {
      els.seconds.textContent = sSec;
      if (sSec !== prevSec) {
        prevSec = sSec;
        els.seconds.classList.remove("tick");
        void els.seconds.offsetWidth;
        els.seconds.classList.add("tick");
      }
    }
  }

  update();
  setInterval(update, 1000);
}

/* ============================================================
   ROMANTIC MUSIC PLAYER (MP3 OR BUILT-IN WEB AUDIO MUSIC BOX)
   ============================================================ */
class WeddingMusicPlayer {
  constructor() {
    this.isPlaying = false;
    this.audio = null;
    this.ctx = null;
    this.melodyTimer = null;
    this.noteIndex = 0;
    this.fakeProgress = 0;
    this.progressTimer = null;

    // Gentle romantic waltz notes in F major (music-box / harp feel)
    this.melody = [
      349.23, 440.00, 523.25, 659.25, 587.33, 523.25,
      440.00, 523.25, 466.16, 440.00, 392.00, 523.25,
      349.23, 440.00, 587.33, 698.46, 659.25, 587.33,
      523.25, 466.16, 440.00, 392.00, 349.23, 0,
    ];

    if (INVITATION_CONFIG.musicUrl) {
      this.audio = new Audio(INVITATION_CONFIG.musicUrl);
      this.audio.loop = true;
      this.audio.addEventListener("timeupdate", () => this.updateProgressFromAudio());
    }

    this.playBtn = document.getElementById("playPauseBtn");
    this.floatBtn = document.getElementById("floatingMusicBtn");
    this.progressFill = document.getElementById("progressFill");
    this.progressDot = document.getElementById("progressDot");
    this.progressTrack = document.getElementById("progressTrack");

    this.bindUI();
  }

  bindUI() {
    this.playBtn?.addEventListener("click", () => this.toggle());
    this.floatBtn?.addEventListener("click", () => this.toggle());

    document.getElementById("prevBtn")?.addEventListener("click", () => {
      this.noteIndex = 0;
      this.fakeProgress = 0;
      if (this.audio) this.audio.currentTime = 0;
      this.renderProgress(0);
    });

    document.getElementById("nextBtn")?.addEventListener("click", () => {
      this.noteIndex = (this.noteIndex + 6) % this.melody.length;
      this.fakeProgress = (this.fakeProgress + 25) % 100;
      if (this.audio && this.audio.duration) {
        this.audio.currentTime = (this.audio.currentTime + 15) % this.audio.duration;
      }
      this.renderProgress(this.fakeProgress);
    });

    document.getElementById("shuffleBtn")?.addEventListener("click", (e) => {
      e.currentTarget.classList.toggle("active");
    });

    document.getElementById("repeatBtn")?.addEventListener("click", (e) => {
      e.currentTarget.classList.toggle("active");
      if (this.audio) this.audio.loop = e.currentTarget.classList.contains("active");
    });

    this.progressTrack?.addEventListener("click", (e) => {
      const rect = this.progressTrack.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      if (this.audio && this.audio.duration) {
        this.audio.currentTime = pct * this.audio.duration;
      } else {
        this.fakeProgress = pct * 100;
      }
      this.renderProgress(pct * 100);
    });
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  play() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.syncButtons();

    if (this.audio) {
      this.audio.play().catch(() => {
        this.isPlaying = false;
        this.syncButtons();
      });
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === "suspended") this.ctx.resume();

      const playStep = () => {
        if (!this.isPlaying || !this.ctx) return;
        const freq = this.melody[this.noteIndex];
        this.noteIndex = (this.noteIndex + 1) % this.melody.length;

        if (freq > 0) {
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const osc2 = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);
          osc2.type = "triangle";
          osc2.frequency.setValueAtTime(freq * 2, now);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.048, now + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

          const gain2 = this.ctx.createGain();
          gain2.gain.setValueAtTime(0.012, now);
          gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);

          osc.connect(gain);
          osc2.connect(gain2);
          gain2.connect(gain);
          gain.connect(this.ctx.destination);

          osc.start(now);
          osc2.start(now);
          osc.stop(now + 1.4);
          osc2.stop(now + 0.8);
        }
      };

      playStep();
      this.melodyTimer = setInterval(playStep, 560);
      this.progressTimer = setInterval(() => {
        this.fakeProgress = (this.fakeProgress + 0.7) % 100;
        this.renderProgress(this.fakeProgress);
      }, 250);
    } catch {
      // Audio unavailable
    }
  }

  pause() {
    this.isPlaying = false;
    this.syncButtons();
    if (this.audio) this.audio.pause();
    if (this.melodyTimer) clearInterval(this.melodyTimer);
    if (this.progressTimer) clearInterval(this.progressTimer);
    this.melodyTimer = null;
    this.progressTimer = null;
  }

  updateProgressFromAudio() {
    if (!this.audio || !this.audio.duration) return;
    const pct = (this.audio.currentTime / this.audio.duration) * 100;
    this.renderProgress(pct);
  }

  renderProgress(pct) {
    if (this.progressFill) this.progressFill.style.width = `${pct}%`;
    if (this.progressDot) this.progressDot.style.left = `${pct}%`;
    this.progressTrack?.setAttribute("aria-valuenow", String(Math.round(pct)));
  }

  syncButtons() {
    this.playBtn?.classList.toggle("is-playing", this.isPlaying);
    this.floatBtn?.classList.toggle("is-playing", this.isPlaying);
    this.floatBtn?.classList.toggle("is-paused", !this.isPlaying);
  }
}

/* ============================================================
   OPENING ENVELOPE CHOREOGRAPHY
   ============================================================ */
function setupOpeningEnvelope(musicPlayer) {
  const overlay = document.getElementById("openingOverlay");
  const envelope = document.getElementById("introEnvelope");
  const openBtn = document.getElementById("openInviteBtn");
  const burst = document.getElementById("openBurst");
  let opened = false;

  function spawnBurst() {
    if (!burst) return;
    const colors = ["#e0c178", "#c39a50", "#f6f1e4", "#7e8d64"];
    for (let i = 0; i < 26; i++) {
      const dot = document.createElement("span");
      dot.className = "burst-particle";
      const angle = (Math.PI * 2 * i) / 26 + (Math.random() - 0.5) * 0.25;
      const dist = 90 + Math.random() * 190;
      const size = 4 + Math.random() * 6;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      dot.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
      burst.appendChild(dot);
      setTimeout(() => dot.remove(), 1200);
    }
  }

  function openInvitation() {
    if (opened) return;
    opened = true;

    overlay?.classList.add("is-opening");
    spawnBurst();
    musicPlayer.play();

    // After 3D flap opens & card slides up, fade overlay away and unlock scroll
    setTimeout(() => {
      overlay?.classList.add("is-done");
      document.body.classList.remove("locked");
      triggerVisibleReveals();
    }, 1550);
  }

  envelope?.addEventListener("click", openInvitation);
  envelope?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openInvitation();
    }
  });
  openBtn?.addEventListener("click", openInvitation);
}

/* ============================================================
   SCROLL REVEALS, PARALLAX & TIMELINE PROGRESS
   ============================================================ */
let revealObserver = null;

function setupScrollAnimations() {
  const reveals = document.querySelectorAll(".reveal");

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
  );

  reveals.forEach((el) => revealObserver.observe(el));

  // Scroll-linked itinerary timeline, love story line, reading ribbon & subtle parallax
  const timeline = document.getElementById("timeline");
  const timelineProgress = document.getElementById("timelineProgress");
  const storyTimeline = document.getElementById("storyTimeline");
  const storyLineFill = document.getElementById("storyLineFill");
  const progressBar = document.getElementById("storyProgressBar");
  const parallaxEls = document.querySelectorAll("[data-parallax]");

  function onScroll() {
    const vh = window.innerHeight;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - vh;

    if (progressBar && docHeight > 0) {
      const pct = Math.max(0, Math.min(100, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }

    if (storyTimeline && storyLineFill) {
      const rect = storyTimeline.getBoundingClientRect();
      const total = rect.height + vh * 0.25;
      const progress = Math.max(0, Math.min(1, (vh * 0.72 - rect.top) / total));
      storyLineFill.style.height = `${(progress * 100).toFixed(1)}%`;
    }

    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const total = rect.height + vh * 0.35;
      const progress = Math.max(0, Math.min(1, (vh * 0.72 - rect.top) / total));
      timelineProgress.style.height = `${(progress * 100).toFixed(1)}%`;
    }

    parallaxEls.forEach((el) => {
      const strength = parseFloat(el.getAttribute("data-parallax")) || 12;
      const rect = el.getBoundingClientRect();
      const centerPct = (rect.top + rect.height / 2 - vh / 2) / vh;
      const y = centerPct * strength;
      el.style.transform = `scale(1.08) translateY(${y.toFixed(1)}px)`;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function triggerVisibleReveals() {
  const vh = window.innerHeight;
  document.querySelectorAll(".hero-section .reveal, .music-section .reveal").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.98) {
      el.classList.add("is-visible");
    }
  });
}

/* ============================================================
   AMBIENT BACKDROP PARTICLES & DRIFTING PETALS IN CANVAS
   ============================================================ */
function spawnAmbientParticles() {
  const host = document.getElementById("ambientParticles");
  if (host) {
    for (let i = 0; i < 16; i++) {
      const dot = document.createElement("span");
      dot.className = "ambient-dot";
      const size = 6 + Math.random() * 14;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.animationDuration = `${11 + Math.random() * 14}s`;
      dot.style.animationDelay = `${Math.random() * 10}s`;
      host.appendChild(dot);
    }
  }

  const petalHost = document.getElementById("canvasPetals");
  if (petalHost) {
    const colors = [
      "rgba(195, 154, 80, 0.45)",
      "rgba(126, 141, 100, 0.42)",
      "rgba(242, 233, 210, 0.55)",
      "rgba(168, 134, 68, 0.35)",
    ];
    for (let i = 0; i < 14; i++) {
      const petal = document.createElement("span");
      petal.className = "petal-mote";
      const w = 5 + Math.random() * 7;
      const h = w * (0.6 + Math.random() * 0.5);
      petal.style.width = `${w.toFixed(1)}px`;
      petal.style.height = `${h.toFixed(1)}px`;
      petal.style.left = `${Math.random() * 96}%`;
      petal.style.background = colors[i % colors.length];
      petal.style.animationDuration = `${14 + Math.random() * 16}s`;
      petal.style.animationDelay = `${Math.random() * 18}s`;
      petalHost.appendChild(petal);
    }
  }
}

/* ============================================================
   COPY BANK NUMBER + TOAST
   ============================================================ */
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function setupCopyBank() {
  const btn = document.getElementById("copyBankBtn");
  btn?.addEventListener("click", async () => {
    const raw = INVITATION_CONFIG.bankNumber.replace(/\s+/g, "");
    try {
      await navigator.clipboard.writeText(raw);
      showToast(`No. rekening ${INVITATION_CONFIG.bankNumber} berhasil disalin`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = raw;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`No. rekening ${INVITATION_CONFIG.bankNumber} berhasil disalin`);
    }
  });
}

/* ============================================================
   RSVP MODAL & LOCAL WISHES WALL (BUG-FIXED)
   ============================================================ */
const GUEST_SUBMITTED_KEY = "undangan_rsvp_mine_v1";

function loadWishes() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function formatWishTime(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
  } catch {
    return "";
  }
}

function updateConfirmedBadge() {
  const pill = document.getElementById("rsvpConfirmedPill");
  const text = document.getElementById("rsvpConfirmedText");
  const btn = document.getElementById("openRsvpBtn");
  if (!pill || !text || !btn) return;

  try {
    const mine = JSON.parse(localStorage.getItem(GUEST_SUBMITTED_KEY) || "null");
    if (mine && mine.name) {
      pill.hidden = false;
      text.textContent =
        mine.status === "Hadir"
          ? `✓ ${mine.name} • Hadir (${mine.count} org)`
          : `✓ ${mine.name} • Berhalangan hadir`;
      btn.textContent = "Perbarui Konfirmasi";
      return;
    }
  } catch {
    // ignore
  }
  pill.hidden = true;
  btn.textContent = "Konfirmasi di sini";
}

function renderWishes() {
  const wishes = loadWishes();
  const list = document.getElementById("wishesList");
  const empty = document.getElementById("wishesEmpty");
  const statHadir = document.getElementById("statHadir");
  const statTamu = document.getElementById("statTamu");
  const statUcapan = document.getElementById("statUcapan");
  if (!list) return;

  let countHadir = 0;
  let totalTamu = 0;
  wishes.forEach((w) => {
    if (w.status === "Hadir") {
      countHadir += 1;
      totalTamu += Math.max(1, parseInt(w.count, 10) || 1);
    }
  });

  if (statHadir) statHadir.textContent = String(countHadir);
  if (statTamu) statTamu.textContent = String(totalTamu);
  if (statUcapan) statUcapan.textContent = String(wishes.length);

  list.innerHTML = "";
  if (!wishes.length) {
    if (empty) empty.hidden = false;
    return;
  }

  if (empty) empty.hidden = true;
  wishes
    .slice()
    .reverse()
    .forEach((w) => {
      const isAbsent = w.status !== "Hadir";
      const item = document.createElement("div");
      item.className = `wish-item${isAbsent ? " is-absent" : ""}`;
      item.innerHTML = `
        <div class="wish-item-head">
          <span class="wish-name"></span>
          <span class="wish-badge"></span>
        </div>
        <p class="wish-msg"></p>
        <span class="wish-time"></span>
      `;
      item.querySelector(".wish-name").textContent = w.name || "Tamu Undangan";
      item.querySelector(".wish-badge").textContent = isAbsent
        ? "Tidak Hadir"
        : `Hadir • ${Math.max(1, parseInt(w.count, 10) || 1)} org`;
      item.querySelector(".wish-msg").textContent = w.message || "Selamat berbahagia untuk kedua mempelai!";
      item.querySelector(".wish-time").textContent = formatWishTime(w.createdAt);
      list.appendChild(item);
    });
}

function setupRsvpModal() {
  const modal = document.getElementById("rsvpModal");
  const openBtn = document.getElementById("openRsvpBtn");
  const closeBtn = document.getElementById("closeRsvpBtn");
  const form = document.getElementById("rsvpForm");
  const nameInput = document.getElementById("rsvpName");
  const nameError = document.getElementById("rsvpNameError");
  const statusInput = document.getElementById("rsvpStatus");
  const countSelect = document.getElementById("rsvpCount");
  const countField = document.getElementById("guestCountField");
  const msgInput = document.getElementById("rsvpMessage");
  const attButtons = Array.from(document.querySelectorAll(".att-btn"));

  function setStatus(status) {
    if (statusInput) statusInput.value = status;
    attButtons.forEach((b) => {
      const active = b.getAttribute("data-status") === status;
      b.classList.toggle("is-selected", active);
      b.setAttribute("aria-checked", String(active));
    });
    if (countField) {
      countField.hidden = status !== "Hadir";
    }
  }

  function prefillGuest() {
    // Keep last saved RSVP if exists, else fall back to ?to= query parameter
    try {
      const mine = JSON.parse(localStorage.getItem(GUEST_SUBMITTED_KEY) || "null");
      if (mine && mine.name) {
        if (nameInput) nameInput.value = mine.name;
        setStatus(mine.status || "Hadir");
        if (countSelect && mine.count) countSelect.value = String(mine.count);
        if (msgInput && mine.message) msgInput.value = mine.message;
        return;
      }
    } catch {
      // ignore
    }

    const params = new URLSearchParams(window.location.search);
    const guest = params.get("to") || params.get("tamu");
    if (guest && nameInput && !nameInput.value) {
      nameInput.value = guest.trim().slice(0, 60);
    }
    setStatus("Hadir");
  }

  function openModal() {
    if (!modal) return;
    prefillGuest();
    if (nameError) nameError.hidden = true;
    nameInput?.classList.remove("has-error");
    modal.hidden = false;
    document.body.classList.add("locked");
    setTimeout(() => nameInput?.focus(), 80);
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    // Only unlock scroll if opening envelope overlay is already closed
    const overlay = document.getElementById("openingOverlay");
    if (!overlay || overlay.classList.contains("is-done")) {
      document.body.classList.remove("locked");
    }
  }

  attButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setStatus(btn.getAttribute("data-status") || "Hadir");
    });
  });

  nameInput?.addEventListener("input", () => {
    if (nameInput.value.trim().length > 0) {
      nameInput.classList.remove("has-error");
      if (nameError) nameError.hidden = true;
    }
  });

  openBtn?.addEventListener("click", openModal);
  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const cleanName = nameInput ? nameInput.value.trim() : "";
    if (!cleanName) {
      nameInput?.classList.add("has-error");
      if (nameError) nameError.hidden = false;
      nameInput?.focus();
      return;
    }

    const status = statusInput?.value || "Hadir";
    const entry = {
      name: cleanName,
      status,
      count: status === "Hadir" ? countSelect?.value || "1" : "0",
      message: msgInput?.value.trim() || "",
      createdAt: new Date().toISOString(),
    };

    const wishes = loadWishes();
    // Update existing entry if same guest name re-submits (case-insensitive)
    const existingIdx = wishes.findIndex(
      (w) => (w.name || "").trim().toLowerCase() === cleanName.toLowerCase()
    );
    if (existingIdx >= 0) {
      wishes[existingIdx] = entry;
    } else {
      wishes.push(entry);
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
      localStorage.setItem(GUEST_SUBMITTED_KEY, JSON.stringify(entry));
    } catch {
      // ignore storage errors
    }

    renderWishes();
    updateConfirmedBadge();
    closeModal();
    showToast(
      existingIdx >= 0
        ? "Konfirmasi kehadiran Anda berhasil diperbarui!"
        : "Terima kasih! Konfirmasi kehadiran Anda telah tersimpan."
    );
  });

  renderWishes();
  updateConfirmedBadge();
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  hydrateContent();
  buildCalendar();
  startCountdown();
  spawnAmbientParticles();
  const musicPlayer = new WeddingMusicPlayer();
  musicPlayer.syncButtons();
  setupOpeningEnvelope(musicPlayer);
  setupScrollAnimations();
  setupCopyBank();
  setupRsvpModal();
});
