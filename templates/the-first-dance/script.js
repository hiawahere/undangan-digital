/* ============================================================
   CONFIGURABLE DATA — THE FIRST DANCE (NO-SCROLL ANIMATED DECK)
   ============================================================ */
const INVITATION_CONFIG = {
  bride: "Alya",
  groom: "Radit",
  brideFull: "Alya Putri Maharani",
  groomFull: "Raditya Pratama",
  brideParents: "Putri pertama dari Bpk. Hendra Wijaya & Ibu Ratna Dewi",
  groomParents: "Putra kedua dari Bpk. Budi Santoso & Ibu Sari Kusuma",
  fullDateLine: "Sabtu, 23 Oktober 2027",
  weddingDateISO: "2027-10-23T16:00:00+07:00",
  dayNameUpper: "SABTU",
  dayNumber: "23",
  year: "2027",
  monthYearUpper: "OKTOBER 2027",
  shortDate: "23 . 10 . 2027",
  ceremonyTime: "16.00 WIB",
  receptionTime: "18.30 WIB",
  venueName: "Ballroom Château de Lumière",
  venueAddress: "Jl. Taman Kemang Selatan No. 88, Jakarta Selatan",
  mapsUrl: "https://maps.google.com/?q=Kemang+Jakarta+Selatan",
};

const STORAGE_KEY = "first_dance_wishes_v1";
const MINE_KEY = "first_dance_mine_v1";

function hydrate() {
  const coupleNames = `${INVITATION_CONFIG.bride} & ${INVITATION_CONFIG.groom}`;
  const map = { ...INVITATION_CONFIG, coupleNames };
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const k = el.getAttribute("data-bind");
    if (map[k] !== undefined) el.textContent = map[k];
  });
  const mapsLink = document.getElementById("mapsLink");
  if (mapsLink) mapsLink.href = INVITATION_CONFIG.mapsUrl;

  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to") || params.get("tamu");
  if (guest) {
    const clean = guest.trim().slice(0, 60);
    const el = document.getElementById("openingGuest");
    if (el) el.textContent = `Kepada Yth. ${clean}`;
    const input = document.getElementById("rsvpName");
    if (input) input.value = clean;
  }
}

/* Gentle monochrome piano waltz via Web Audio */
class SoftWaltz {
  constructor() {
    this.ctx = null;
    this.timer = null;
    this.playing = false;
    this.idx = 0;
    this.notes = [
      329.63, 392.0, 493.88, 587.33, 523.25, 493.88,
      392.0, 440.0, 493.88, 523.25, 493.88, 440.0,
      329.63, 392.0, 523.25, 659.25, 587.33, 523.25,
      493.88, 440.0, 392.0, 0,
    ];
    this.btn = document.getElementById("musicBtn");
    this.btn?.addEventListener("click", () => this.toggle());
  }

  play() {
    if (this.playing) return;
    this.playing = true;
    this.btn?.classList.remove("is-paused");
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!this.ctx) this.ctx = new AC();
      if (this.ctx.state === "suspended") this.ctx.resume();
      const step = () => {
        if (!this.playing || !this.ctx) return;
        const f = this.notes[this.idx];
        this.idx = (this.idx + 1) % this.notes.length;
        if (!f) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.04, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.3);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 1.35);
      };
      step();
      this.timer = setInterval(step, 560);
    } catch {
      // ignore audio error
    }
  }

  pause() {
    this.playing = false;
    this.btn?.classList.add("is-paused");
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  toggle() {
    if (this.playing) this.pause();
    else this.play();
  }
}

/* 6-Scene Interactive Animated Deck Controller */
class CinemaDeck {
  constructor() {
    this.slides = Array.from(document.querySelectorAll(".deck-slide"));
    this.bars = Array.from(document.querySelectorAll(".pbar"));
    this.prevBtn = document.getElementById("prevSlideBtn");
    this.nextBtn = document.getElementById("nextSlideBtn");
    this.counter = document.getElementById("sceneCounter");
    this.deckEl = document.getElementById("cinemaDeck");
    this.current = 0;

    this.prevBtn?.addEventListener("click", () => this.prev());
    this.nextBtn?.addEventListener("click", () => this.next());
    this.bars.forEach((bar) => {
      bar.addEventListener("click", () => {
        const idx = Number(bar.dataset.goto);
        if (!Number.isNaN(idx)) this.goTo(idx);
      });
    });

    // Keyboard arrow navigation
    document.addEventListener("keydown", (e) => {
      const modal = document.getElementById("rsvpModal");
      if (modal && !modal.hidden) return;
      if (e.key === "ArrowRight") this.next();
      else if (e.key === "ArrowLeft") this.prev();
    });

    // Touch swipe left / right
    let startX = 0;
    this.deckEl?.addEventListener("touchstart", (e) => {
      startX = e.changedTouches[0].clientX;
    }, { passive: true });
    this.deckEl?.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) {
        if (dx < 0) this.next();
        else this.prev();
      }
    }, { passive: true });

    this.render();
  }

  goTo(idx) {
    const clamped = Math.max(0, Math.min(this.slides.length - 1, idx));
    this.current = clamped;
    this.render();
  }

  next() {
    if (this.current < this.slides.length - 1) {
      this.current += 1;
      this.render();
    } else {
      // Loop back to scene 1 on "Ulangi"
      this.current = 0;
      this.render();
    }
  }

  prev() {
    if (this.current > 0) {
      this.current -= 1;
      this.render();
    }
  }

  render() {
    this.slides.forEach((s, i) => {
      s.classList.toggle("is-active", i === this.current);
    });
    this.bars.forEach((b, i) => {
      b.classList.toggle("is-active", i === this.current);
      b.classList.toggle("is-visited", i < this.current);
    });
    if (this.counter) {
      const romans = ["I", "II", "III", "IV", "V", "VI"];
      this.counter.textContent = `BABAK ${romans[this.current] || this.current + 1} / VI`;
    }
    if (this.prevBtn) {
      this.prevBtn.disabled = this.current === 0;
    }
    if (this.nextBtn) {
      const nextLabels = [
        "Lanjut: Tarian Pertama →",
        "Lanjut: Iringan Musik →",
        "Lanjut: Susunan Acara →",
        "Lanjut: Perayaan Malam →",
        "Lanjut: Doa & RSVP →",
        "↻ Putar Ulang Kisah",
      ];
      this.nextBtn.textContent = nextLabels[this.current] || "Lanjut →";
    }
  }
}

/* Opening Grand Double Doors */
function setupDoors(music, deck) {
  const overlay = document.getElementById("doorsOverlay");
  const stage = document.getElementById("doorStage");
  const btn = document.getElementById("openDoorBtn");
  let opened = false;

  const open = () => {
    if (opened) return;
    opened = true;
    overlay?.classList.add("is-opening");
    music.play();
    setTimeout(() => {
      overlay?.classList.add("is-done");
      document.body.classList.remove("locked");
      deck.goTo(0);
    }, 1350);
  };

  stage?.addEventListener("click", open);
  btn?.addEventListener("click", open);
  stage?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  });
}

/* Countdown */
function startCountdown() {
  const target = new Date(INVITATION_CONFIG.weddingDateISO).getTime();
  const d = document.getElementById("cdDays");
  const h = document.getElementById("cdHours");
  const m = document.getElementById("cdMinutes");
  const s = document.getElementById("cdSeconds");
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    if (d) d.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    if (h) h.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
    if (m) m.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
    if (s) s.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  };
  tick();
  setInterval(tick, 1000);
}

/* Delicate White Ink Fireworks inside Arched Window */
function initWindowFireworks() {
  const canvas = document.getElementById("windowFireworks");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const sparks = [];
  const stars = Array.from({ length: 36 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.5 + Math.random() * 1,
    a: 0.25 + Math.random() * 0.55,
  }));

  const resize = () => {
    canvas.width = canvas.offsetWidth || 180;
    canvas.height = canvas.offsetHeight || 238;
  };
  resize();
  window.addEventListener("resize", resize);

  function spawn() {
    const cx = (0.25 + Math.random() * 0.5) * canvas.width;
    const cy = (0.18 + Math.random() * 0.34) * canvas.height;
    const rays = 14 + Math.floor(Math.random() * 6);
    for (let i = 0; i < rays; i++) {
      const a = (Math.PI * 2 * i) / rays + (Math.random() - 0.5) * 0.16;
      const sp = 0.8 + Math.random() * 1.1;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 1,
        decay: 0.014 + Math.random() * 0.01,
        hist: [],
      });
    }
  }

  let timer = 0;
  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((st) => {
      ctx.beginPath();
      ctx.arc(st.x * canvas.width, st.y * canvas.height, st.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(244,243,239,${st.a})`;
      ctx.fill();
    });
    timer++;
    if (timer > 72) {
      timer = 0;
      spawn();
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.hist.push({ x: p.x, y: p.y });
      if (p.hist.length > 6) p.hist.shift();
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.014;
      p.life -= p.decay;
      if (p.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      if (p.hist.length > 1) {
        ctx.beginPath();
        ctx.moveTo(p.hist[0].x, p.hist[0].y);
        for (let j = 1; j < p.hist.length; j++) ctx.lineTo(p.hist[j].x, p.hist[j].y);
        ctx.strokeStyle = `rgba(246, 245, 240, ${Math.max(0, p.life)})`;
        ctx.lineWidth = 1.6 * p.life;
        ctx.lineCap = "round";
        ctx.stroke();
      }
    }
    requestAnimationFrame(render);
  }
  spawn();
  render();
}

/* RSVP & Wishes */
function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__fdToast);
  window.__fdToast = setTimeout(() => t.classList.remove("show"), 2500);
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
  const list = document.getElementById("wishesList");
  const count = document.getElementById("wishCount");
  const empty = document.getElementById("wishesEmpty");
  const pill = document.getElementById("confirmedPill");

  if (count) count.textContent = String(wishes.length);
  if (empty) empty.hidden = wishes.length > 0;

  if (pill) {
    try {
      const mine = JSON.parse(localStorage.getItem(MINE_KEY) || "null");
      if (mine && mine.name) {
        pill.hidden = false;
        pill.textContent =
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
    el.className = "wish-item";
    el.innerHTML = `<strong></strong><span></span>`;
    el.querySelector("strong").textContent = `${w.name} • ${w.status === "Hadir" ? "Hadir" : "Tidak Hadir"}`;
    el.querySelector("span").textContent = w.message || "Selamat berbahagia!";
    list.appendChild(el);
  });
}

function setupRsvp() {
  const modal = document.getElementById("rsvpModal");
  const form = document.getElementById("rsvpForm");
  const nameInput = document.getElementById("rsvpName");
  const nameError = document.getElementById("rsvpNameError");
  const statusInput = document.getElementById("rsvpStatus");
  const countField = document.getElementById("guestCountField");
  const countSelect = document.getElementById("rsvpCount");
  const msgInput = document.getElementById("rsvpMessage");
  const btns = Array.from(document.querySelectorAll(".att-btn"));

  const setStatus = (st) => {
    if (statusInput) statusInput.value = st;
    btns.forEach((b) => b.classList.toggle("is-selected", b.dataset.status === st));
    if (countField) countField.hidden = st !== "Hadir";
  };

  btns.forEach((b) => b.addEventListener("click", () => setStatus(b.dataset.status)));

  const close = () => {
    if (modal) modal.hidden = true;
  };

  document.getElementById("openRsvpBtn")?.addEventListener("click", () => {
    if (modal) modal.hidden = false;
    nameInput?.focus();
  });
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

document.addEventListener("DOMContentLoaded", () => {
  hydrate();
  const music = new SoftWaltz();
  const deck = new CinemaDeck();
  setupDoors(music, deck);
  startCountdown();
  initWindowFireworks();
  setupRsvp();
});
