/* ============================================================
   JAVANESE ROYAL — CONFIGURABLE DATA & INTERACTIVITY
   ============================================================ */
const INVITATION_CONFIG = {
  bride: "Sekar",
  groom: "Arya",
  brideFull: "Sekar Ayuningtyas",
  groomFull: "Arya Danendra Putra",
  coupleNames: "Sekar & Arya",
  brideParents: "Putri pertama dari Bapak R. Hendra Kusuma & Ibu Dewi Ratnasari",
  groomParents: "Putra kedua dari Bapak Bambang Suryono & Ibu Sri Wahyuni",
  shortDate: "12 . 12 . 2026",
  fullDateLabel: "Sabtu, 12 Desember 2026",
  weddingDateISO: "2026-12-12T08:00:00+07:00",
  ceremonyTime: "08.00 – 10.00 WIB",
  receptionTime: "11.00 – 14.00 WIB",
  venueAddress: "Jl. Malioboro Selatan No. 18, Yogyakarta",
  mapsUrl: "https://maps.google.com/?q=Yogyakarta",
};

const STORAGE_KEY = "javanese_royal_wishes_v1";
const DEFAULT_WISHES = [
  { name: "Ratna & Bagus", status: "Hadir", count: "2", wish: "Sugeng mangayu bagya Sekar & Arya! Mugi dados keluarga sakinah, mawaddah, warahmah." },
  { name: "Nadia Putri", status: "Hadir", count: "1", wish: "Indah sekali nuansa Jawa keratonnya. Selamat menempuh hidup baru!" },
];

function hydrate() {
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const k = el.getAttribute("data-bind");
    if (INVITATION_CONFIG[k] !== undefined) el.textContent = INVITATION_CONFIG[k];
  });
  const maps = document.getElementById("mapsLink");
  if (maps) maps.href = INVITATION_CONFIG.mapsUrl;

  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to") || params.get("tamu");
  if (guest) {
    const clean = guest.trim().slice(0, 60);
    const og = document.getElementById("openingGuest");
    if (og) og.textContent = clean;
    const pill = document.getElementById("heroGuestPill");
    if (pill) {
      pill.innerHTML = "Yth. <strong></strong>";
      pill.querySelector("strong").textContent = clean;
    }
    const input = document.getElementById("rsvpName");
    if (input) input.value = clean;
  }
}

/* Soft Javanese Slendro Pentatonic Chime via Web Audio */
class SlendroChime {
  constructor() {
    this.ctx = null;
    this.timer = null;
    this.playing = false;
    this.idx = 0;
    // Slendro pentatonic frequencies (approx D, E, G, A, B)
    this.notes = [293.66, 329.63, 392.0, 440.0, 493.88, 440.0, 392.0, 329.63, 293.66, 0, 392.0, 493.88, 587.33, 493.88, 440.0, 0];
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
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.036, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 1.85);
      };
      step();
      this.timer = setInterval(step, 680);
    } catch { /* ignore */ }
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

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__jrToast);
  window.__jrToast = setTimeout(() => t.classList.remove("show"), 2500);
}

function startCountdown() {
  const target = new Date(INVITATION_CONFIG.weddingDateISO).getTime();
  const d = document.getElementById("cdDays");
  const h = document.getElementById("cdHours");
  const m = document.getElementById("cdMins");
  const s = document.getElementById("cdSecs");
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

function loadWishes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_WISHES;
  } catch { return DEFAULT_WISHES; }
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderWishes() {
  const list = loadWishes();
  const host = document.getElementById("wishesList");
  const count = document.getElementById("wishCount");
  if (count) count.textContent = String(list.length);
  if (!host) return;
  host.innerHTML = list.map((w) => `
    <div class="wish-item">
      <strong>${esc(w.name)} · ${esc(w.status)}</strong>
      <span>${esc(w.wish)}</span>
    </div>
  `).join("");
}

function setupActions() {
  document.getElementById("copyAcctBtn")?.addEventListener("click", async () => {
    const acct = document.getElementById("acctNum")?.textContent.replace(/\s+/g, "") || "";
    try {
      await navigator.clipboard.writeText(acct);
      showToast("Nomor rekening berhasil disalin!");
    } catch { showToast("Nomor rekening: " + acct); }
  });

  document.getElementById("rsvpForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rsvpName")?.value.trim();
    const status = document.getElementById("rsvpStatus")?.value || "Hadir";
    const count = document.getElementById("rsvpCount")?.value || "1";
    const wish = document.getElementById("rsvpWish")?.value.trim();
    if (!name || !wish) return;
    const list = loadWishes();
    list.unshift({ name, status, count, wish });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch { /* ignore */ }
    renderWishes();
    e.target.reset();
    showToast("Matur nuwun! Konfirmasi & doa Anda telah tersimpan.");
  });
}

function setupScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const bar = document.getElementById("royalProgress");
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!bar || ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0) bar.style.width = `${Math.min(100, Math.max(0, (window.scrollY / max) * 100)).toFixed(1)}%`;
      ticking = false;
    });
  }, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  hydrate();
  const music = new SlendroChime();
  startCountdown();
  renderWishes();
  setupActions();
  setupScroll();

  const gate = document.getElementById("royalGate");
  document.getElementById("openGateBtn")?.addEventListener("click", () => {
    gate?.classList.add("is-open");
    document.body.classList.remove("locked");
    document.body.classList.add("is-entered");
    music.play();
    setTimeout(() => gate?.classList.add("is-done"), 1300);
  });
});
