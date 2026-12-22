/* ============================================================
   SAGE GARDEN — CONFIGURABLE DATA & INTERACTIVITY
   ============================================================ */
const INVITATION_CONFIG = {
  bride: "Alya",
  groom: "Radit",
  brideFull: "Alya Putri Maharani",
  groomFull: "Raditya Pratama",
  brideParents: "Putri pertama dari Bpk. Hendra Wijaya & Ibu Ratna Dewi",
  groomParents: "Putra kedua dari Bpk. Budi Santoso & Ibu Sari Kusuma",
  coupleNames: "Alya & Radit",
  datePipe: "29 | 08 | 2026",
  dayNumber: "29",
  weddingDateISO: "2026-08-29T16:00:00+07:00",
  venueName: "Taman Glasshouse Villa Senja",
  venueAddress: "Jl. Raya Puncak Km. 12, Bogor, Jawa Barat",
  mapsUrl: "https://maps.google.com/?q=Puncak+Bogor",
};

const STORAGE_KEY = "sage_garden_wishes_v1";
const MINE_KEY = "sage_garden_mine_v1";

const DEFAULT_WISHES = [
  {
    name: "Kirana & Dimas",
    status: "Hadir",
    count: "2",
    wish: "Selamat berbahagia Alya & Radit! Semoga menjadi keluarga sakinah, mawaddah, warahmah.",
  },
  {
    name: "Salsa Rahma",
    status: "Hadir",
    count: "1",
    wish: "Indah sekali konsep tamannya! Sampai jumpa di hari bahagia kalian.",
  },
];

function hydrate() {
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (INVITATION_CONFIG[key] !== undefined) el.textContent = INVITATION_CONFIG[key];
  });
  const mapsLink = document.getElementById("mapsLink");
  if (mapsLink) mapsLink.href = INVITATION_CONFIG.mapsUrl;

  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to") || params.get("tamu");
  if (guest) {
    const clean = guest.trim().slice(0, 60);
    const greet = document.getElementById("guestGreeting");
    if (greet) greet.textContent = `Kepada Yth. ${clean}`;
    const gateGuest = document.getElementById("gateGuest");
    if (gateGuest) gateGuest.textContent = `Kepada Yth. ${clean}`;
    const input = document.getElementById("rsvpName");
    if (input) input.value = clean;
  }
}

/* Soft Garden Harp Music via Web Audio */
class GardenHarp {
  constructor() {
    this.ctx = null;
    this.timer = null;
    this.playing = false;
    this.idx = 0;
    this.notes = [
      261.63, 329.63, 392.0, 523.25, 493.88, 392.0,
      293.66, 349.23, 440.0, 587.33, 523.25, 440.0,
      246.94, 329.63, 392.0, 493.88, 440.0, 392.0,
      220.0, 261.63, 329.63, 0,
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
        gain.gain.exponentialRampToValueAtTime(0.032, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 1.55);
      };
      step();
      this.timer = setInterval(step, 620);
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
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__sgToast);
  window.__sgToast = setTimeout(() => el.classList.remove("show"), 2500);
}

function startCountdown() {
  const target = new Date(INVITATION_CONFIG.weddingDateISO).getTime();
  const dEl = document.getElementById("cdDays");
  const hEl = document.getElementById("cdHours");
  const mEl = document.getElementById("cdMins");
  const sEl = document.getElementById("cdSecs");
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    if (dEl) dEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    if (hEl) hEl.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
    if (mEl) mEl.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
    if (sEl) sEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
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
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderWishes() {
  const list = loadWishes();
  const host = document.getElementById("wishesList");
  const count = document.getElementById("wishCount");
  const badge = document.getElementById("confirmedBadge");
  if (count) count.textContent = String(list.length);

  if (badge) {
    try {
      const mine = JSON.parse(localStorage.getItem(MINE_KEY) || "null");
      if (mine?.name) {
        badge.hidden = false;
        badge.textContent =
          mine.status === "Hadir"
            ? `✓ ${mine.name} • Hadir (${mine.count} org)`
            : `✓ ${mine.name} • Berhalangan`;
      }
    } catch {
      // ignore
    }
  }

  if (!host) return;
  host.innerHTML = list
    .map(
      (w) => `
      <div class="wish-item">
        <strong>${escapeHtml(w.name)} · ${escapeHtml(w.status)}</strong>
        <span>${escapeHtml(w.wish)}</span>
      </div>
    `
    )
    .join("");
}

function setupModals() {
  const openModal = (id) => {
    const m = document.getElementById(id);
    if (m) m.hidden = false;
  };
  const closeModal = (id) => {
    const m = document.getElementById(id);
    if (m) m.hidden = true;
  };

  document.getElementById("openGiftBtn")?.addEventListener("click", () => openModal("giftModal"));
  document.getElementById("openRsvpBtn")?.addEventListener("click", () => openModal("rsvpModal"));
  document.getElementById("openInspireBtn")?.addEventListener("click", () => {
    showToast("Palet busana: Pastel Dusty Rose, Dusty Blue, Ivory & Warm Earth.");
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll(".modal-overlay").forEach((ov) => {
    ov.addEventListener("click", (e) => {
      if (e.target === ov) ov.hidden = true;
    });
  });

  document.getElementById("copyAcctBtn")?.addEventListener("click", async () => {
    const acct = document.getElementById("acctNumber")?.textContent.replace(/\s+/g, "") || "";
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
    closeModal("rsvpModal");
    showToast("Terima kasih! Konfirmasi & doa Anda telah tersimpan.");
  });
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const bar = document.getElementById("sageProgress");
  window.addEventListener(
    "scroll",
    () => {
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = `${Math.min(100, Math.max(0, pct)).toFixed(1)}%`;
    },
    { passive: true }
  );
}

function setupLightbox() {
  const modal = document.getElementById("lightboxModal");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCap");
  const closeBtn = document.getElementById("lightboxClose");

  document.querySelectorAll(".prewed-card").forEach((card) => {
    card.addEventListener("click", () => {
      const pic = card.querySelector("img");
      if (!pic || !modal || !img) return;
      img.src = pic.src;
      img.alt = pic.alt;
      if (cap) cap.textContent = card.dataset.caption || "";
      modal.hidden = false;
    });
  });

  const close = () => { if (modal) modal.hidden = true; };
  closeBtn?.addEventListener("click", close);
  modal?.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

document.addEventListener("DOMContentLoaded", () => {
  hydrate();
  const harp = new GardenHarp();
  startCountdown();
  renderWishes();
  setupModals();
  setupLightbox();
  setupReveal();

  const gate = document.getElementById("gardenGate");
  const openBtn = document.getElementById("openGateBtn");
  openBtn?.addEventListener("click", () => {
    gate?.classList.add("is-open");
    document.body.classList.remove("gate-locked");
    document.body.classList.add("gate-opened");
    harp.play();
  });
});
