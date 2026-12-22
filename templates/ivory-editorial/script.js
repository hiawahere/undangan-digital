/* ============================================================
   IVORY EDITORIAL — CONFIGURABLE DATA & INTERACTIVITY
   ============================================================ */
const INVITATION_CONFIG = {
  bride: "Alya",
  groom: "Radit",
  brideFull: "Alya Putri Maharani",
  groomFull: "Raditya Pratama",
  coupleNames: "Alya & Radit",
  weddingDateISO: "2027-02-14T08:00:00+07:00",
  shortDate: "14 . 02 . 2027",
  monthYearUpper: "FEBRUARI 2027",
  fullDateLabel: "Minggu, 14 Februari 2027 · Jakarta Selatan",
  ceremonyTime: "08.00 – 10.00 WIB",
  receptionTime: "11.00 – 14.00 WIB",
  venueName: "Glasshouse Pavilion & Conservatory",
  venueAddress: "Jl. Kemang Timur No. 42, Jakarta Selatan",
  mapsUrl: "https://maps.google.com/?q=Kemang+Timur+Jakarta+Selatan",
};

const STORAGE_KEY = "ivory_editorial_wishes_v1";

const DEFAULT_WISHES = [
  {
    name: "Kirana & Dimas",
    status: "Hadir",
    count: "2",
    wish: "Selamat menempuh hidup baru Alya & Radit! Semoga selalu hangat, penuh tawa, dan saling menguatkan.",
  },
  {
    name: "Nadia Larasati",
    status: "Hadir",
    count: "1",
    wish: "Bahagia selalu untuk kalian berdua. Sampai jumpa di hari bahagia!",
  },
];

function hydrate() {
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (INVITATION_CONFIG[key] !== undefined) {
      el.textContent = INVITATION_CONFIG[key];
    }
  });

  const mapsLink = document.getElementById("mapsLink");
  if (mapsLink) mapsLink.href = INVITATION_CONFIG.mapsUrl;

  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to") || params.get("tamu");
  if (guest) {
    const clean = guest.trim().slice(0, 60);
    const openingGuest = document.getElementById("openingGuest");
    if (openingGuest) openingGuest.textContent = `Kepada Yth. ${clean}`;
    const rsvpInput = document.getElementById("rsvpName");
    if (rsvpInput) rsvpInput.value = clean;
  }
}

/* Warm ambient chord progression via Web Audio */
class EditorialAmbience {
  constructor() {
    this.ctx = null;
    this.timer = null;
    this.playing = false;
    this.idx = 0;
    this.chords = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 392.0],  // G6
    ];
    this.btn = document.getElementById("musicBtn");
    this.btn?.addEventListener("click", () => this.toggle());
  }

  playChord(freqs) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    freqs.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.025, now + i * 0.08 + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 2.8);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 2.9);
    });
  }

  start() {
    if (this.playing) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!this.ctx) this.ctx = new AudioCtx();
    if (this.ctx.state === "suspended") this.ctx.resume();

    this.playing = true;
    this.btn?.classList.remove("is-paused");

    const tick = () => {
      if (!this.playing) return;
      this.playChord(this.chords[this.idx % this.chords.length]);
      this.idx += 1;
      this.timer = setTimeout(tick, 3000);
    };
    tick();
  }

  stop() {
    this.playing = false;
    clearTimeout(this.timer);
    this.btn?.classList.add("is-paused");
  }

  toggle() {
    if (this.playing) this.stop();
    else this.start();
  }
}

function showToast(msg) {
  const el = document.getElementById("edToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__edToastTimer);
  window.__edToastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function startCountdown() {
  const target = new Date(INVITATION_CONFIG.weddingDateISO).getTime();
  const dEl = document.getElementById("cdDays");
  const hEl = document.getElementById("cdHours");
  const mEl = document.getElementById("cdMins");
  const sEl = document.getElementById("cdSecs");

  const update = () => {
    const diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    if (dEl) dEl.textContent = String(days).padStart(2, "0");
    if (hEl) hEl.textContent = String(hours).padStart(2, "0");
    if (mEl) mEl.textContent = String(mins).padStart(2, "0");
    if (sEl) sEl.textContent = String(secs).padStart(2, "0");
  };

  update();
  setInterval(update, 1000);
}

function loadWishes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_WISHES;
  } catch {
    return DEFAULT_WISHES;
  }
}

function saveWishes(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderWishes() {
  const host = document.getElementById("wishesList");
  const countEl = document.getElementById("wishCount");
  if (!host) return;

  const list = loadWishes();
  if (countEl) countEl.textContent = `${list.length} pesan`;

  host.innerHTML = list
    .map(
      (item) => `
      <article class="wish-item">
        <div class="wish-top">
          <strong>${escapeHtml(item.name)}</strong>
          <span class="wish-badge">${escapeHtml(item.status)}</span>
        </div>
        <p class="wish-text">${escapeHtml(item.wish)}</p>
      </article>
    `
    )
    .join("");
}

function setupRsvpForm() {
  const form = document.getElementById("rsvpForm");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rsvpName")?.value.trim();
    const status = document.getElementById("rsvpStatus")?.value || "Hadir";
    const count = document.getElementById("rsvpCount")?.value || "1";
    const wish = document.getElementById("rsvpWish")?.value.trim();

    if (!name || !wish) return;

    const list = loadWishes();
    list.unshift({ name, status, count, wish });
    saveWishes(list);
    renderWishes();

    form.reset();
    showToast("Terima kasih, konfirmasi & ucapan Anda telah tersimpan.");
  });
}

function setupLightbox() {
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");

  document.querySelectorAll(".masonry-item").forEach((item) => {
    item.addEventListener("click", () => {
      const pic = item.querySelector("img");
      if (!pic || !box || !img) return;
      img.src = pic.src;
      img.alt = pic.alt;
      if (cap) cap.textContent = item.getAttribute("data-caption") || "";
      box.hidden = false;
    });
  });

  const close = () => {
    if (box) box.hidden = true;
  };

  closeBtn?.addEventListener("click", close);
  box?.addEventListener("click", (e) => {
    if (e.target === box) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function setupScrollEffects() {
  const line = document.getElementById("readingLine");
  window.addEventListener(
    "scroll",
    () => {
      if (!line) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      line.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    },
    { passive: true }
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  hydrate();
  startCountdown();
  renderWishes();
  setupRsvpForm();
  setupLightbox();
  setupScrollEffects();

  const ambience = new EditorialAmbience();
  const cover = document.getElementById("coverOverlay");
  const openBtn = document.getElementById("openCoverBtn");

  openBtn?.addEventListener("click", () => {
    cover?.classList.add("is-open");
    document.body.classList.remove("locked");
    ambience.start();
  });
});
