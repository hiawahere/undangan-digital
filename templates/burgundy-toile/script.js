/* ============================================================
   BURGUNDY TOILE — CONFIGURABLE DATA & INTERACTIVITY
   ============================================================ */
const INVITATION_CONFIG = {
  bride: "Lucia",
  groom: "Daniel",
  coupleNames: "Lucia & Daniel",
  brideParents: "Putri Bpk. Hendra Wijaya & Ibu Ratna Dewi",
  groomParents: "Putra Bpk. Budi Santoso & Ibu Sari Kusuma",
  monthYearUpper: "AGUSTUS 2026",
  weddingDateISO: "2026-08-08T17:00:00+07:00",
  ceremonyTime: "17.00 WIB",
  venueName: "Villa Verde Manzana",
  venueAddress: "Jl. Taman Kemang Selatan No. 12, Jakarta Selatan",
  mapsUrl: "https://maps.google.com/?q=Kemang+Jakarta+Selatan",
};

const STORAGE_KEY = "burgundy_toile_wishes_v1";
const MINE_KEY = "burgundy_toile_mine_v1";

const DEFAULT_WISHES = [
  { name: "Clara & Reza", status: "Hadir", count: "2", wish: "Selamat berbahagia Lucia & Daniel! Semoga cinta kalian selalu hangat selamanya." },
  { name: "Dina Kartika", status: "Hadir", count: "1", wish: "Elegan sekali konsep burgundy-nya! Sampai bertemu di hari bahagia." },
];

function hydrate() {
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const k = el.getAttribute("data-bind");
    if (INVITATION_CONFIG[k] !== undefined) el.textContent = INVITATION_CONFIG[k];
  });
  const mapsLink = document.getElementById("mapsLink");
  if (mapsLink) mapsLink.href = INVITATION_CONFIG.mapsUrl;

  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to") || params.get("tamu");
  if (guest) {
    const clean = guest.trim().slice(0, 60);
    const greet = document.getElementById("openingGuest");
    if (greet) greet.textContent = `Kepada Yth. ${clean}`;
    const heroPill = document.getElementById("heroGuestPill");
    if (heroPill) {
      heroPill.innerHTML = "Kepada Yth. <strong></strong>";
      heroPill.querySelector("strong").textContent = clean;
    }
    const rsvpLine = document.getElementById("rsvpGuestLine");
    if (rsvpLine) {
      rsvpLine.innerHTML = "Halo, <strong></strong>";
      rsvpLine.querySelector("strong").textContent = clean;
    }
    const input = document.getElementById("rsvpName");
    if (input) input.value = clean;
  }
}

/* Romantic Web Audio Waltz */
class WineWaltz {
  constructor() {
    this.ctx = null;
    this.timer = null;
    this.playing = false;
    this.idx = 0;
    this.notes = [
      220.0, 261.63, 329.63, 440.0, 392.0, 329.63,
      196.0, 246.94, 293.66, 392.0, 349.23, 293.66,
      174.61, 220.0, 261.63, 349.23, 329.63, 261.63,
      196.0, 246.94, 329.63, 0,
    ];
    this.btn = document.getElementById("playToggleBtn");
    this.fab = document.getElementById("musicFabBtn");
    this.eq = document.getElementById("eqBars");
    this.fill = document.getElementById("playerFill");
    this.btn?.addEventListener("click", () => this.toggle());
    this.fab?.addEventListener("click", () => this.toggle());
  }

  play() {
    if (this.playing) return;
    this.playing = true;
    if (this.btn) this.btn.textContent = "❚❚";
    this.eq?.classList.add("is-playing");
    this.fab?.classList.add("is-spinning");
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!this.ctx) this.ctx = new AC();
      if (this.ctx.state === "suspended") this.ctx.resume();
      const step = () => {
        if (!this.playing || !this.ctx) return;
        const f = this.notes[this.idx];
        this.idx = (this.idx + 1) % this.notes.length;
        if (this.fill) this.fill.style.width = `${Math.round((this.idx / this.notes.length) * 100)}%`;
        if (!f) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.038, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 1.45);
      };
      step();
      this.timer = setInterval(step, 580);
    } catch {
      // ignore
    }
  }

  pause() {
    this.playing = false;
    if (this.btn) this.btn.textContent = "▶";
    this.eq?.classList.remove("is-playing");
    this.fab?.classList.remove("is-spinning");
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
  clearTimeout(window.__btToast);
  window.__btToast = setTimeout(() => t.classList.remove("show"), 2500);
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
  } catch {
    return DEFAULT_WISHES;
  }
}

function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function renderWishes() {
  const list = loadWishes();
  const host = document.getElementById("wishesList");
  const count = document.getElementById("wishCount");
  const pill = document.getElementById("confirmedPill");
  if (count) count.textContent = String(list.length);

  if (pill) {
    try {
      const mine = JSON.parse(localStorage.getItem(MINE_KEY) || "null");
      if (mine?.name) {
        pill.hidden = false;
        pill.textContent = mine.status === "Hadir" ? `✓ ${mine.name} • Hadir` : `✓ ${mine.name} • Berhalangan`;
      }
    } catch {
      // ignore
    }
  }

  if (!host) return;
  host.innerHTML = list.map((w) => `
    <div class="wish-item">
      <strong>${escapeHtml(w.name)} · ${escapeHtml(w.status)}</strong>
      <span>${escapeHtml(w.wish)}</span>
    </div>
  `).join("");
}

function setupModalsAndActions() {
  const open = (id) => { const m = document.getElementById(id); if (m) m.hidden = false; };
  const close = (id) => { const m = document.getElementById(id); if (m) m.hidden = true; };

  document.getElementById("openRsvpBtn")?.addEventListener("click", () => open("rsvpModal"));
  document.getElementById("openPaletteBtn")?.addEventListener("click", () => open("paletteModal"));
  document.getElementById("addCalBtn")?.addEventListener("click", () => {
    showToast("Tanggal pernikahan: 8 Agustus 2026 pukul 17.00 WIB");
  });

  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => close(b.dataset.close)));
  document.querySelectorAll(".modal-overlay").forEach((ov) => ov.addEventListener("click", (e) => {
    if (e.target === ov) ov.hidden = true;
  }));

  document.getElementById("copyAcctBtn")?.addEventListener("click", async () => {
    const acct = document.getElementById("acctNum")?.textContent.replace(/\s+/g, "") || "";
    try {
      await navigator.clipboard.writeText(acct);
      showToast("Nomor rekening berhasil disalin!");
    } catch {
      showToast("Nomor rekening: " + acct);
    }
  });

  document.getElementById("rsvpForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rsvpName")?.value.trim();
    const status = document.getElementById("rsvpStatus")?.value || "Hadir";
    const count = document.getElementById("rsvpCount")?.value || "1";
    const wish = document.getElementById("rsvpWish")?.value.trim();
    if (!name || !wish) return;

    const entry = { name, status, count, wish };
    const list = loadWishes();
    list.unshift(entry);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      localStorage.setItem(MINE_KEY, JSON.stringify(entry));
    } catch {
      // ignore
    }
    renderWishes();
    close("rsvpModal");
    showToast("Terima kasih! Konfirmasi Anda telah tersimpan.");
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

  const line = document.getElementById("readingLine");
  const parallaxItems = [
    { el: document.querySelector(".letter-underlay"), speed: -0.04, rot: 3 },
    { el: document.querySelector(".itin-letter-bg"), speed: 0.05, rot: -3 },
    { el: document.querySelector(".w-left"), speed: 0.035, rot: 0 },
    { el: document.querySelector(".w-right"), speed: -0.035, rot: 0 },
  ].filter((item) => item.el);

  window.addEventListener("scroll", () => {
    const sy = window.scrollY;
    if (line) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0) line.style.width = `${Math.min(100, Math.max(0, (sy / max) * 100)).toFixed(1)}%`;
    }
    parallaxItems.forEach(({ el, speed, rot }) => {
      const rect = el.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight / 2) * speed;
      el.style.transform = `translateY(${offset.toFixed(1)}px) rotate(${rot}deg)`;
    });
  }, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  hydrate();
  const music = new WineWaltz();
  startCountdown();
  renderWishes();
  setupModalsAndActions();
  setupScroll();

  const overlay = document.getElementById("envOverlay");
  let opened = false;
  document.getElementById("openEnvBtn")?.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    // Stage 1: Crack wax seal + flip 3D top flap + raise letter card
    overlay?.classList.add("is-opening");
    music.play();
    // Stage 2: Part deep burgundy velvet curtains sideways & reveal page
    setTimeout(() => {
      overlay?.classList.add("is-parting");
      document.body.classList.remove("locked");
      document.body.classList.add("is-entered");
    }, 520);
    // Stage 3: Cleanly hide overlay after curtains finish parting
    setTimeout(() => {
      overlay?.classList.add("is-open");
    }, 1750);
  });
});
