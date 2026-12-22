/* ============================================================
   CONFIGURABLE WEDDING DATA — CINEMATIC CHÂTEAU
   ============================================================ */
const INVITATION_CONFIG = {
  bride: "Alya",
  groom: "Radit",
  weddingDateISO: "2027-10-23T16:00:00+07:00",
  fullDate: "Sabtu, 23 Oktober 2027",
  ceremonyTime: "16.00 WIB",
  receptionTime: "18.30 WIB",
  venueName: "Château de Lumière",
  venueAddress: "Jl. Taman Kemang Selatan No. 88, Jakarta Selatan",
  mapsUrl: "https://maps.google.com/?q=Kemang+Jakarta+Selatan",
  // Durasi setiap adegan (ms) saat film berjalan otomatis (6 adegan)
  sceneDurations: [6800, 6800, 7200, 6400, 7500, 12000],
};

const STORAGE_KEY = "cinematic_rsvp_wishes_v1";
const MINE_KEY = "cinematic_rsvp_mine_v1";

/* ============================================================
   HYDRATE CONTENT & GUEST NAME
   ============================================================ */
function hydrateContent() {
  const coupleNames = `${INVITATION_CONFIG.bride} & ${INVITATION_CONFIG.groom}`;
  const coupleUpper = coupleNames.toUpperCase();
  const map = {
    coupleNames,
    coupleUpper,
    fullDate: INVITATION_CONFIG.fullDate,
    ceremonyTime: INVITATION_CONFIG.ceremonyTime,
    receptionTime: INVITATION_CONFIG.receptionTime,
    venueName: INVITATION_CONFIG.venueName,
    venueAddress: INVITATION_CONFIG.venueAddress,
  };

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (map[key]) el.textContent = map[key];
  });

  const mapsLink = document.getElementById("mapsLink");
  if (mapsLink) mapsLink.href = INVITATION_CONFIG.mapsUrl;

  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to") || params.get("tamu");
  if (guest) {
    const clean = guest.trim().slice(0, 60);
    const el = document.getElementById("curtainGuest");
    if (el) el.textContent = `Kepada Yth. ${clean}`;
    const nameInput = document.getElementById("rsvpName");
    if (nameInput) nameInput.value = clean;
  }
}

/* ============================================================
   TWINKLING STARFIELD CANVAS
   ============================================================ */
function initStars(canvasId, count = 75) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = canvas.offsetWidth || 430;
    canvas.height = canvas.offsetHeight || 780;
  }
  resize();
  window.addEventListener("resize", resize);

  const stars = Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random() * 0.72,
    r: 0.6 + Math.random() * 1.5,
    phase: Math.random() * Math.PI * 2,
    speed: 0.015 + Math.random() * 0.025,
  }));

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((s) => {
      s.phase += s.speed;
      const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
      ctx.beginPath();
      ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 242, 224, ${alpha.toFixed(2)})`;
      ctx.fill();
    });
    requestAnimationFrame(render);
  }
  render();
}

/* ============================================================
   HAND-DRAWN PASTEL FIREWORKS CANVAS (SCENE 4)
   ============================================================ */
function initFireworks() {
  const canvas = document.getElementById("fireworksCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const particles = [];
  const stars = Array.from({ length: 65 }, () => ({
    x: Math.random(),
    y: Math.random() * 0.6,
    r: 0.6 + Math.random() * 1.2,
    a: 0.25 + Math.random() * 0.6,
  }));

  const palettes = ["#f6f5f2", "#e2e1dd", "#cfceca", "#ffffff"];

  function resize() {
    canvas.width = canvas.offsetWidth || 430;
    canvas.height = canvas.offsetHeight || 780;
  }
  resize();
  window.addEventListener("resize", resize);

  function spawnBurst() {
    const cx = (0.2 + Math.random() * 0.6) * canvas.width;
    const cy = (0.12 + Math.random() * 0.28) * canvas.height;
    const color = palettes[Math.floor(Math.random() * palettes.length)];
    const rays = 18 + Math.floor(Math.random() * 10);

    for (let i = 0; i < rays; i++) {
      const angle = (Math.PI * 2 * i) / rays + (Math.random() - 0.5) * 0.18;
      const speed = 1.6 + Math.random() * 2.2;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.012 + Math.random() * 0.01,
        color,
        history: [],
      });
    }
  }

  let burstTimer = 0;
  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background stars
    stars.forEach((s) => {
      ctx.beginPath();
      ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 242, 224, ${s.a})`;
      ctx.fill();
    });

    burstTimer++;
    if (burstTimer > 62) {
      burstTimer = 0;
      spawnBurst();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.history.push({ x: p.x, y: p.y });
      if (p.history.length > 7) p.history.shift();
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.025; // subtle gravity
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      if (p.history.length > 1) {
        ctx.beginPath();
        ctx.moveTo(p.history[0].x, p.history[0].y);
        for (let j = 1; j < p.history.length; j++) {
          ctx.lineTo(p.history[j].x, p.history[j].y);
        }
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.lineWidth = 3.2 * p.life;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    requestAnimationFrame(render);
  }

  spawnBurst();
  setTimeout(spawnBurst, 450);
  render();
}

/* ============================================================
   BOKEH PARTICLES (SCENE 3)
   ============================================================ */
function spawnBokeh() {
  const host = document.getElementById("bokehLayer");
  if (!host) return;
  for (let i = 0; i < 16; i++) {
    const d = document.createElement("span");
    d.className = "bokeh-dot";
    const size = 8 + Math.random() * 18;
    d.style.width = `${size}px`;
    d.style.height = `${size}px`;
    d.style.left = `${Math.random() * 96}%`;
    d.style.animationDuration = `${8 + Math.random() * 10}s`;
    d.style.animationDelay = `${Math.random() * 9}s`;
    host.appendChild(d);
  }
}

/* ============================================================
   COUNTDOWN TIMER
   ============================================================ */
function startCountdown() {
  const target = new Date(INVITATION_CONFIG.weddingDateISO).getTime();
  const els = {
    d: document.getElementById("cdDays"),
    h: document.getElementById("cdHours"),
    m: document.getElementById("cdMinutes"),
    s: document.getElementById("cdSeconds"),
  };

  function update() {
    const diff = Math.max(0, target - Date.now());
    if (els.d) els.d.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    if (els.h) els.h.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
    if (els.m) els.m.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
    if (els.s) els.s.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  }
  update();
  setInterval(update, 1000);
}

/* ============================================================
   ROMANTIC WALTZ MUSIC-BOX (WEB AUDIO)
   ============================================================ */
class CinemaAudio {
  constructor() {
    this.ctx = null;
    this.timer = null;
    this.playing = false;
    this.muted = false;
    this.idx = 0;
    this.notes = [
      392.00, 493.88, 587.33, 659.25, 587.33, 493.88,
      329.63, 493.88, 587.33, 739.99, 659.25, 587.33,
      349.23, 440.00, 523.25, 659.25, 587.33, 523.25,
      392.00, 493.88, 587.33, 493.88, 392.00, 0,
    ];
    this.btn = document.getElementById("musicToggleBtn");
    this.btn?.addEventListener("click", () => this.toggleMute());
  }

  start() {
    if (this.playing) return;
    this.playing = true;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!this.ctx) this.ctx = new AC();
      if (this.ctx.state === "suspended") this.ctx.resume();

      const step = () => {
        if (!this.playing || this.muted || !this.ctx) return;
        const f = this.notes[this.idx];
        this.idx = (this.idx + 1) % this.notes.length;
        if (!f) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.045, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 1.3);
      };
      step();
      this.timer = setInterval(step, 520);
    } catch {
      // ignore audio errors
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    this.btn?.classList.toggle("is-muted", this.muted);
    if (!this.muted && this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }
}

/* ============================================================
   VINTAGE PROJECTOR DUST SPECKS
   ============================================================ */
function spawnFilmDust() {
  const host = document.getElementById("filmDustLayer");
  if (!host) return;
  for (let i = 0; i < 18; i++) {
    const speck = document.createElement("span");
    speck.className = "dust-speck";
    const size = 2 + Math.random() * 3.5;
    speck.style.width = `${size.toFixed(1)}px`;
    speck.style.height = `${size.toFixed(1)}px`;
    speck.style.left = `${Math.random() * 96}%`;
    speck.style.top = `${15 + Math.random() * 80}%`;
    speck.style.animationDuration = `${7 + Math.random() * 9}s`;
    speck.style.animationDelay = `${Math.random() * 10}s`;
    host.appendChild(speck);
  }
}

/* ============================================================
   AUTO-PLAYING CINEMA REEL CONTROLLER (NO STORY BARS)
   ============================================================ */
function setupCinemaReel(audio) {
  const scenes = Array.from(document.querySelectorAll(".scene"));
  const counter = document.getElementById("sceneCounter");
  const playBtn = document.getElementById("playPauseBtn");
  const curtain = document.getElementById("curtainOverlay");

  let current = 0;
  let isPlaying = false;
  let started = false;
  let elapsed = 0;
  let lastTick = performance.now();

  function showScene(index) {
    current = (index + scenes.length) % scenes.length;
    elapsed = 0;
    scenes.forEach((sc, i) => {
      sc.classList.toggle("is-active", i === current);
    });
    if (counter) counter.textContent = `${current + 1} / ${scenes.length}`;
  }

  function setPlaying(state) {
    isPlaying = state;
    lastTick = performance.now();
    playBtn?.classList.toggle("is-paused", !isPlaying);
  }

  function loop(now) {
    if (started && isPlaying) {
      const dt = now - lastTick;
      elapsed += dt;
      const dur = INVITATION_CONFIG.sceneDurations[current] || 7500;
      if (elapsed >= dur) {
        if (current < scenes.length - 1) {
          showScene(current + 1);
        } else {
          setPlaying(false); // stop nicely on RSVP scene
        }
      }
    }
    lastTick = now;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  document.getElementById("startFilmBtn")?.addEventListener("click", () => {
    started = true;
    curtain?.classList.add("is-hidden");
    showScene(0);
    setPlaying(true);
    audio.start();
  });

  playBtn?.addEventListener("click", () => {
    if (!started) return;
    setPlaying(!isPlaying);
  });

  document.getElementById("prevSceneBtn")?.addEventListener("click", () => showScene(current - 1));
  document.getElementById("nextSceneBtn")?.addEventListener("click", () => showScene(current + 1));
  document.getElementById("tapPrev")?.addEventListener("click", () => showScene(current - 1));
  document.getElementById("tapNext")?.addEventListener("click", () => showScene(current + 1));

  document.getElementById("replayFilmBtn")?.addEventListener("click", () => {
    showScene(0);
    setPlaying(true);
  });

  // Keyboard support
  document.addEventListener("keydown", (e) => {
    if (!started || !document.getElementById("rsvpModal")?.hidden) return;
    if (e.key === "ArrowRight") showScene(current + 1);
    if (e.key === "ArrowLeft") showScene(current - 1);
    if (e.key === " ") {
      e.preventDefault();
      setPlaying(!isPlaying);
    }
  });

  return { pause: () => setPlaying(false) };
}

/* ============================================================
   RSVP MODAL & LOCAL WISHES
   ============================================================ */
function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__ctToast);
  window.__ctToast = setTimeout(() => t.classList.remove("show"), 2600);
}

function loadWishes() {
  try {
    const d = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(d) ? d : [];
  } catch {
    return [];
  }
}

function renderWishes() {
  const wishes = loadWishes();
  const list = document.getElementById("rcWishesList");
  const count = document.getElementById("wishCount");
  const confirmed = document.getElementById("rcConfirmed");
  if (count) count.textContent = String(wishes.length);

  if (confirmed) {
    try {
      const mine = JSON.parse(localStorage.getItem(MINE_KEY) || "null");
      if (mine && mine.name) {
        confirmed.hidden = false;
        confirmed.textContent =
          mine.status === "Hadir"
            ? `✓ ${mine.name} • Hadir (${mine.count} org)`
            : `✓ ${mine.name} • Berhalangan hadir`;
      }
    } catch {
      // ignore
    }
  }

  if (!list) return;
  list.innerHTML = "";
  wishes.slice().reverse().forEach((w) => {
    const el = document.createElement("div");
    el.className = "rc-wish-item";
    el.innerHTML = `<strong></strong><span></span>`;
    el.querySelector("strong").textContent = `${w.name} (${w.status === "Hadir" ? "Hadir" : "Tidak Hadir"})`;
    el.querySelector("span").textContent = w.message || "Selamat berbahagia!";
    list.appendChild(el);
  });
}

function setupRsvp(reel) {
  const modal = document.getElementById("rsvpModal");
  const form = document.getElementById("rsvpForm");
  const nameInput = document.getElementById("rsvpName");
  const nameError = document.getElementById("rsvpNameError");
  const statusInput = document.getElementById("rsvpStatus");
  const countField = document.getElementById("countField");
  const countSelect = document.getElementById("rsvpCount");
  const msgInput = document.getElementById("rsvpMessage");
  const pills = Array.from(document.querySelectorAll(".att-pill"));

  function setStatus(st) {
    if (statusInput) statusInput.value = st;
    pills.forEach((p) => p.classList.toggle("is-selected", p.dataset.status === st));
    if (countField) countField.hidden = st !== "Hadir";
  }

  pills.forEach((p) => p.addEventListener("click", () => setStatus(p.dataset.status)));

  document.getElementById("openRsvpBtn")?.addEventListener("click", () => {
    reel.pause();
    if (modal) modal.hidden = false;
    nameInput?.focus();
  });

  const close = () => {
    if (modal) modal.hidden = true;
  };
  document.getElementById("closeRsvpBtn")?.addEventListener("click", close);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) close();
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const clean = nameInput?.value.trim() || "";
    if (!clean) {
      if (nameError) nameError.hidden = false;
      nameInput?.focus();
      return;
    }
    if (nameError) nameError.hidden = true;

    const status = statusInput?.value || "Hadir";
    const entry = {
      name: clean,
      status,
      count: status === "Hadir" ? countSelect?.value || "1" : "0",
      message: msgInput?.value.trim() || "",
    };

    const wishes = loadWishes();
    const idx = wishes.findIndex((w) => w.name.toLowerCase() === clean.toLowerCase());
    if (idx >= 0) wishes[idx] = entry;
    else wishes.push(entry);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
      localStorage.setItem(MINE_KEY, JSON.stringify(entry));
    } catch {
      // ignore
    }

    renderWishes();
    close();
    showToast("Terima kasih! Konfirmasi Anda telah tersimpan.");
  });

  renderWishes();
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  hydrateContent();
  initStars("curtainStars", 70);
  initStars("starsCanvas1", 75);
  initStars("starsCanvas2", 75);
  initFireworks();
  spawnBokeh();
  spawnFilmDust();
  startCountdown();
  const audio = new CinemaAudio();
  const reel = setupCinemaReel(audio);
  setupRsvp(reel);
});
