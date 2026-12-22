/* ============================================================
   REGENCY LAVENDER — CONFIGURABLE DATA & INTERACTIVITY
   ============================================================ */
const INVITATION_CONFIG = {
  bride: "Alexander",
  groom: "Elizabeth",
  coupleNames: "Alexander & Elizabeth",
  fullDateLabel: "18 Juli 2027",
  shortDate: "18 / 07 / 2027",
  weddingDateISO: "2027-07-18T16:30:00+07:00",
  venueName: "Miracleon Great Hall & Gardens",
  venueAddress: "Jl. Taman Lavender Indah No. 25, Bandung",
  mapsUrl: "https://maps.google.com/?q=Bandung",
};

const STORAGE_KEY = "regency_lavender_wishes_v1";
const DEFAULT_WISHES = [
  { name: "Clara & Julian", status: "Hadir", wish: "Selamat berbahagia! Nuansa Regency lavender-nya anggun sekali." },
  { name: "Mila Safitri", status: "Hadir", wish: "Semoga selalu dipenuhi cinta, tawa, dan keberkahan selamanya." },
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
      pill.innerHTML = "Kepada Yth. <strong></strong>";
      pill.querySelector("strong").textContent = clean;
    }
    const bottomGuest = document.getElementById("heroGuestBottom");
    if (bottomGuest) {
      bottomGuest.innerHTML = "Kepada Yth. <strong></strong>";
      bottomGuest.querySelector("strong").textContent = clean;
    }
    const input = document.getElementById("rsvpName");
    if (input) input.value = clean;
  }
}

/* Soft Regency Strings / Music Box via Web Audio */
class RegencyMusicBox {
  constructor() {
    this.ctx = null;
    this.timer = null;
    this.playing = false;
    this.idx = 0;
    this.notes = [
      392.0, 493.88, 587.33, 659.25, 587.33, 493.88,
      349.23, 440.0, 523.25, 587.33, 523.25, 440.0,
      329.63, 392.0, 493.88, 523.25, 493.88, 392.0,
      293.66, 392.0, 440.0, 0,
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
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.03, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 1.55);
      };
      step();
      this.timer = setInterval(step, 600);
    } catch {
      // ignore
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

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__rlToast);
  window.__rlToast = setTimeout(() => t.classList.remove("show"), 2500);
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
  const giftModal = document.getElementById("giftModal");
  document.getElementById("openGiftBtn")?.addEventListener("click", () => { if (giftModal) giftModal.hidden = false; });
  document.getElementById("closeGiftBtn")?.addEventListener("click", () => { if (giftModal) giftModal.hidden = true; });
  giftModal?.addEventListener("click", (e) => { if (e.target === giftModal) giftModal.hidden = true; });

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
    const status = document.querySelector('input[name="att"]:checked')?.value || "Hadir";
    const wish = document.getElementById("rsvpWish")?.value.trim();
    if (!name || !wish) return;
    const list = loadWishes();
    list.unshift({ name, status, wish });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch { /* ignore */ }
    renderWishes();
    e.target.reset();
    showToast("Terima kasih! Konfirmasi & doa Anda telah tersimpan.");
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

  const meetStage = document.getElementById("meetStage");
  document.getElementById("replayMeetBtn")?.addEventListener("click", () => {
    if (!meetStage) return;
    meetStage.classList.remove("is-replaying");
    void meetStage.offsetWidth;
    meetStage.classList.add("is-replaying");
  });

  const bar = document.getElementById("regencyProgress");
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
  const music = new RegencyMusicBox();
  startCountdown();
  renderWishes();
  setupActions();
  setupScroll();

  const overlay = document.getElementById("laceOverlay");
  const openBtn = document.getElementById("openEnvBtn");
  let opened = false;
  const triggerOpen = () => {
    if (opened) return;
    opened = true;
    // Stage 1: Break wax seal + flip 3D lace flap + raise Regency invitation card
    overlay?.classList.add("is-opening");
    music.play();
    // Stage 2: Part soft lavender-parchment curtains sideways
    setTimeout(() => {
      overlay?.classList.add("is-parting");
      document.body.classList.remove("locked");
      document.body.classList.add("is-entered");
    }, 620);
    // Stage 3: Cleanly hide overlay after 3D folio pages finish opening
    setTimeout(() => {
      overlay?.classList.add("is-open");
    }, 2000);
  };
  openBtn?.addEventListener("click", triggerOpen);
  openBtn?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerOpen();
    }
  });
});
