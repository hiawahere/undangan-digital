/* ============================================================
   KATALOG TEMPLATE UNDANGAN
   Untuk menambah template baru nanti:
   1. Buat folder di templates/<slug>/
   2. Tambahkan 1 objek baru di array TEMPLATES di bawah ini
   ============================================================ */

const TEMPLATES = [
  {
    id: "botanical-toile",
    name: "Botanical Toile",
    category: "Vintage Botanical",
    status: "live",
    url: "templates/botanical-toile/index.html",
    description:
      "Nuansa hijau zaitun klasik dengan motif Toile de Jouy, amplop pembuka 3D bersegel lilin emas, kertas robek handmade, kisah cinta, musik, dan RSVP.",
    swatches: ["#566341", "#c8c9c2", "#f6f4ef", "#c39a50"],
    previewBg: "linear-gradient(155deg, #c8c9c2 0%, #b5b7ae 100%)",
    sheetStyle: {
      bg: "#f6f4ef",
      color: "#2c3125",
      border: "1px solid rgba(86,99,65,0.28)",
    },
    useArchPhoto: true,
    sampleNames: "Fernanda & Josue",
    sampleDate: "23 . 10 . 2027",
    features: ["Amplop Pembuka 3D", "Kisah Cinta Timeline", "Music Box Bawaan", "RSVP & Ucapan"],
  },
  {
    id: "cinematic-chateau",
    name: "Cinematic Château",
    category: "Cinematic Animated",
    status: "live",
    url: "templates/cinematic-chateau/index.html",
    description:
      "Undangan animasi film klasik bergaya monokrom tinta arang & plester Venesia: kastil malam, dansa pertama, pelayan Save the Date, dan kembang api putih.",
    swatches: ["#111113", "#e2e1dd", "#8d8c88", "#f6f5f2"],
    previewBg: "linear-gradient(160deg, #1b1b1e 0%, #3a3a3d 100%)",
    sheetStyle: {
      bg: "linear-gradient(180deg, #151517 0%, #38383b 100%)",
      color: "#f6f5f2",
      border: "1px solid rgba(246,245,242,0.32)",
    },
    useArchPhoto: false,
    archPhoto: "templates/the-first-dance/assets/candle-dance.jpg",
    sampleNames: "Alya & Radit",
    sampleDate: "23 . 10 . 2027",
    features: ["Animasi Film Berjalan", "Gaya Tinta Monokrom", "Kembang Api Canvas", "RSVP Tanpa Card"],
  },
  {
    id: "the-first-dance",
    name: "The First Dance",
    category: "Vintage Monochrome",
    status: "live",
    url: "templates/the-first-dance/index.html",
    description:
      "Terinspirasi ballroom klasik monokrom: pintu ganda 3D yang terbuka di atas tangga besi tempa, lampu gantung, plester Venesia, lilin berkedip, dan jendela kembang api.",
    swatches: ["#f5f4f0", "#d4d3cf", "#5e5e60", "#222224"],
    previewBg: "linear-gradient(155deg, #eae9e5 0%, #c8c7c3 100%)",
    sheetStyle: {
      bg: "#f5f4f0",
      color: "#222224",
      border: "1px solid rgba(34,34,36,0.28)",
    },
    useArchPhoto: false,
    archPhoto: "templates/the-first-dance/assets/doors-stairs.jpg",
    sampleNames: "Alya & Radit",
    sampleDate: "23 . 10 . 2027",
    features: ["Pintu Ganda 3D", "Lampu Gantung & Plester", "Jendela Kembang Api", "Musik Waltz & RSVP"],
  },
  {
    id: "ivory-editorial",
    name: "Ivory Editorial",
    category: "Minimalist Editorial",
    status: "live",
    url: "templates/ivory-editorial/index.html",
    description:
      "Desain bersih bergaya majalah modern dengan tipografi serif tajam, ruang putih lega, dan galeri foto berbingkai halus.",
    swatches: ["#faf8f4", "#d8d1c5", "#2c2c2c", "#8e8474"],
    previewBg: "linear-gradient(155deg, #ece7de 0%, #ddd6ca 100%)",
    sheetStyle: {
      bg: "#fffdf9",
      color: "#2c2c2c",
      border: "1px solid rgba(44,44,44,0.16)",
    },
    useArchPhoto: false,
    archPhoto: "templates/ivory-editorial/assets/editorial-rings.jpg",
    sampleNames: "Alya & Radit",
    sampleDate: "14 . 02 . 2027",
    features: ["Editorial Typography", "Galeri Masonry", "RSVP Cepat"],
  },
  {
    id: "sage-garden",
    name: "Sage Garden",
    category: "Rustic Garden",
    status: "live",
    url: "templates/sage-garden/index.html",
    description:
      "Nuansa taman Eropa klasik dengan bingkai renda vintage, kalender bertanda hati, countdown melingkar, susunan acara, dress code pastel, amplop digital, dan RSVP.",
    swatches: ["#878863", "#f8f3e9", "#9c8c69", "#d97b84"],
    previewBg: "linear-gradient(155deg, #d7dfd3 0%, #b9c5b4 100%)",
    sheetStyle: {
      bg: "#f8f3e9",
      color: "#564f42",
      border: "1px solid rgba(135,136,99,0.38)",
    },
    useArchPhoto: false,
    archPhoto: "templates/sage-garden/assets/hero-garden.jpg",
    sampleNames: "Alya & Radit",
    sampleDate: "29 . 08 . 2026",
    features: ["Lace Doily & Floral", "Kalender & Countdown", "Dress Code & Amplop Digital", "RSVP & Ucapan"],
  },
  {
    id: "burgundy-toile",
    name: "Burgundy Toile",
    category: "Vintage Botanical",
    status: "live",
    url: "templates/burgundy-toile/index.html",
    description:
      "Elegan klasik bernuansa merah burgundy pekat dengan motif Toile de Jouy, amplop lengkung segel lilin emas, kertas robek handmade, tag zaitun, rangkaian acara, amplop digital, dan RSVP.",
    swatches: ["#4a1720", "#c4a057", "#6f7554", "#f7f4ee"],
    previewBg: "linear-gradient(155deg, #581e28 0%, #2f0d13 100%)",
    sheetStyle: {
      bg: "#f7f4ee",
      color: "#4a1720",
      border: "1px solid rgba(74,23,32,0.35)",
    },
    useArchPhoto: false,
    archPhoto: "templates/burgundy-toile/assets/envelope-painting.jpg",
    sampleNames: "Lucia & Daniel",
    sampleDate: "08 . 08 . 2026",
    features: ["Amplop Burgundy 3D", "Kertas Robek & Tag Zaitun", "Music Player Bawaan", "Amplop Digital & RSVP"],
  },
  {
    id: "regency-lavender",
    name: "Regency Lavender",
    category: "Vintage Botanical",
    status: "live",
    url: "templates/regency-lavender/index.html",
    description:
      "Terinspirasi era Regency klasik dengan nuansa lavender lembut, amplop renda bersegel lilin ungu, ilustrasi istana taman, buku antik, formulir RSVP langsung, dan cameo footer.",
    swatches: ["#9786a8", "#ece4dd", "#9ab1c4", "#6e6772"],
    previewBg: "linear-gradient(155deg, #c5bad0 0%, #8e819a 100%)",
    sheetStyle: {
      bg: "#ece4dd",
      color: "#4a424d",
      border: "1px solid rgba(151,134,168,0.45)",
    },
    useArchPhoto: false,
    archPhoto: "templates/regency-lavender/assets/regency-hero.jpg",
    sampleNames: "Alexander & Elizabeth",
    sampleDate: "18 . 07 . 2027",
    features: ["Amplop Renda Segel Ungu", "Ilustrasi Regency HD", "Musik & Countdown", "Formulir RSVP Langsung"],
  },
  {
    id: "javanese-royal",
    name: "Javanese Royal",
    category: "Royal Traditional",
    status: "live",
    url: "templates/javanese-royal/index.html",
    description:
      "Undangan adat Jawa keraton bernuansa merah marun pekat, batik sogan, wayang kulit, gerbang Gunungan 3D, iringan nada pentatonis Slendro, amplop digital, dan RSVP.",
    swatches: ["#630c0d", "#d4af5f", "#f8f1e4", "#6e5246"],
    previewBg: "linear-gradient(155deg, #7b1416 0%, #420708 100%)",
    sheetStyle: {
      bg: "#630c0d",
      color: "#fbf3e2",
      border: "1px solid rgba(212,175,95,0.55)",
    },
    useArchPhoto: false,
    archPhoto: "templates/javanese-royal/assets/javanese-hero.jpg",
    sampleNames: "Sekar & Arya",
    sampleDate: "12 . 12 . 2026",
    features: ["Gerbang Gunungan 3D", "Ilustrasi Pengantin Jawa", "Musik Slendro Bawaan", "Amplop Digital & RSVP"],
  },
  {
    id: "midnight-gold",
    name: "Midnight Gold",
    category: "Royal Gold",
    status: "soon",
    url: "",
    description:
      "Elegan dan mewah untuk resepsi malam hari dengan latar biru-hitam pekat, aksen foil emas, dan transisi berkilau lembut.",
    swatches: ["#1e2636", "#2c384e", "#c9a255", "#f3ead6"],
    previewBg: "linear-gradient(155deg, #2b364d 0%, #171e2b 100%)",
    sheetStyle: {
      bg: "#1f2839",
      color: "#f2e5c6",
      border: "1px solid rgba(201,162,85,0.55)",
    },
    useArchPhoto: false,
    sampleNames: "Kirana & Dimas",
    sampleDate: "12 . 12 . 2027",
    features: ["Gold Foil Effect", "Luxury Night Mode", "RSVP & Gift"],
  },
  {
    id: "terracotta-boho",
    name: "Terracotta Boho",
    category: "Rustic Garden",
    status: "soon",
    url: "",
    description:
      "Hangat dan artistik dengan palet tanah liat terracotta, pasir krem, dan ornamen garis minimalis bernuansa senja.",
    swatches: ["#b36c4f", "#d8b49b", "#f6efe7", "#6f4c3c"],
    previewBg: "linear-gradient(155deg, #e2c5b1 0%, #c69274 100%)",
    sheetStyle: {
      bg: "#f8f0e7",
      color: "#5f3f31",
      border: "1px solid rgba(179,108,79,0.35)",
    },
    useArchPhoto: false,
    sampleNames: "Salsa & Bima",
    sampleDate: "29 . 05 . 2027",
    features: ["Warm Earth Palette", "Organic Shapes", "Music Player"],
  },
  {
    id: "noir-monochrome",
    name: "Noir Monochrome",
    category: "Modern Monochrome",
    status: "soon",
    url: "",
    description:
      "Konsep hitam-putih timeless yang dramatis, sangat cocok untuk foto prewedding editorial dan tipografi kontras tinggi.",
    swatches: ["#141414", "#4d4d4d", "#e8e8e8", "#ffffff"],
    previewBg: "linear-gradient(155deg, #dedede 0%, #bdbdbd 100%)",
    sheetStyle: {
      bg: "#161616",
      color: "#f4f4f4",
      border: "1px solid rgba(255,255,255,0.22)",
    },
    useArchPhoto: false,
    sampleNames: "Celine & Arya",
    sampleDate: "19 . 09 . 2027",
    features: ["High-Contrast Look", "Prewedding Showcase", "Smooth Scroll"],
  },
];

let activeCategory = "Semua";
let searchQuery = "";
let activePreviewTemplate = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__catalogToast);
  window.__catalogToast = setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderFilters() {
  const host = document.getElementById("filterPills");
  if (!host) return;
  const categories = ["Semua", ...new Set(TEMPLATES.map((t) => t.category))];
  host.innerHTML = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-pill${cat === activeCategory ? " is-active" : ""}`;
    btn.textContent = cat;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(cat === activeCategory));
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderFilters();
      renderTemplates();
    });
    host.appendChild(btn);
  });
}

function renderTemplates() {
  const grid = document.getElementById("templatesGrid");
  const empty = document.getElementById("emptyResults");
  if (!grid) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = TEMPLATES.filter((t) => {
    const matchCat = activeCategory === "Semua" || t.category === activeCategory;
    const matchQ =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  grid.innerHTML = "";
  if (empty) empty.hidden = filtered.length > 0;

  filtered.forEach((tpl) => {
    const card = document.createElement("article");
    card.className = "tpl-card";

    const isLive = tpl.status === "live";
    const archHtml = tpl.archPhoto
      ? `<div class="sheet-arch"><img src="${tpl.archPhoto}" alt="" /></div>`
      : tpl.useArchPhoto
      ? `<div class="sheet-arch"><img src="assets/envelope-painting.jpg" alt="" /></div>`
      : "";

    const swatchesHtml = tpl.swatches
      .map((hex) => `<span class="swatch" style="background:${hex}" title="${hex}"></span>`)
      .join("");

    const actionsHtml = isLive
      ? `
        <a href="${tpl.url}" class="tpl-btn-primary">Lihat Demo</a>
        <button type="button" class="tpl-btn-outline" data-preview="${tpl.id}">Preview Cepat</button>
      `
      : `
        <button type="button" class="tpl-btn-disabled" data-soon="${tpl.name}">Segera Hadir</button>
      `;

    card.innerHTML = `
      <div class="tpl-preview" style="background:${tpl.previewBg}">
        <span class="tpl-status-badge ${isLive ? "is-live" : "is-soon"}">
          ${isLive ? "Siap Pakai" : "Segera Hadir"}
        </span>
        <div class="tpl-mini-sheet" style="background:${tpl.sheetStyle.bg};color:${tpl.sheetStyle.color};border:${tpl.sheetStyle.border}">
          ${archHtml}
          <p class="sheet-kicker">Undangan Pernikahan</p>
          <p class="sheet-names">${tpl.sampleNames}</p>
          <span class="sheet-date">${tpl.sampleDate}</span>
        </div>
      </div>
      <div class="tpl-body">
        <p class="tpl-cat">${tpl.category}</p>
        <h3 class="tpl-name">${tpl.name}</h3>
        <p class="tpl-desc">${tpl.description}</p>
        <div class="tpl-swatches" aria-label="Palet warna">${swatchesHtml}</div>
        <div class="tpl-actions">${actionsHtml}</div>
      </div>
    `;

    card.querySelector("[data-preview]")?.addEventListener("click", () => openPreview(tpl));
    card.querySelector("[data-soon]")?.addEventListener("click", () => {
      showToast(`Template "${tpl.name}" masih dalam rencana — bisa kita buatkan kapan saja!`);
    });

    grid.appendChild(card);
  });
}

function buildPreviewUrl(baseUrl, guestName) {
  if (!guestName) return baseUrl;
  const sep = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${sep}to=${encodeURIComponent(guestName)}`;
}

function openPreview(tpl) {
  if (!tpl || tpl.status !== "live") return;
  activePreviewTemplate = tpl;

  const modal = document.getElementById("previewModal");
  const title = document.getElementById("previewTitle");
  const frame = document.getElementById("previewFrame");
  const fullLink = document.getElementById("previewFullLink");
  const sameTab = document.getElementById("previewOpenSameTab");
  const meta = document.getElementById("previewMeta");
  const guestInput = document.getElementById("previewGuestInput");

  const guest = guestInput?.value.trim() || "";
  const url = buildPreviewUrl(tpl.url, guest);

  if (title) title.textContent = tpl.name;
  if (frame) frame.src = url;
  if (fullLink) fullLink.href = url;
  if (sameTab) sameTab.href = url;
  if (meta) {
    meta.innerHTML = `<strong>Fitur termasuk:</strong><br />${tpl.features.map((f) => `• ${f}`).join("<br />")}`;
  }

  if (modal) {
    modal.hidden = false;
    document.body.classList.add("modal-open");
  }
}

function closePreview() {
  const modal = document.getElementById("previewModal");
  const frame = document.getElementById("previewFrame");
  if (modal) modal.hidden = true;
  if (frame) frame.src = "about:blank";
  document.body.classList.remove("modal-open");
}

function setupModalEvents() {
  document.getElementById("closePreviewBtn")?.addEventListener("click", closePreview);
  document.getElementById("previewModal")?.addEventListener("click", (e) => {
    if (e.target.id === "previewModal") closePreview();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePreview();
  });

  document.getElementById("applyGuestBtn")?.addEventListener("click", () => {
    if (!activePreviewTemplate) return;
    const guest = document.getElementById("previewGuestInput")?.value.trim() || "";
    const url = buildPreviewUrl(activePreviewTemplate.url, guest);
    const frame = document.getElementById("previewFrame");
    const fullLink = document.getElementById("previewFullLink");
    const sameTab = document.getElementById("previewOpenSameTab");
    if (frame) frame.src = url;
    if (fullLink) fullLink.href = url;
    if (sameTab) sameTab.href = url;
    showToast(guest ? `Nama tamu "${guest}" diterapkan!` : "Preview dikembalikan ke default.");
  });

  document.getElementById("heroDemoBtn")?.addEventListener("click", () => {
    const firstLive = TEMPLATES.find((t) => t.status === "live");
    if (firstLive) openPreview(firstLive);
  });
}

function setupScrollEffects() {
  const header = document.getElementById("siteHeader");
  window.addEventListener(
    "scroll",
    () => {
      header?.classList.toggle("scrolled", window.scrollY > 12);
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

function updateStats() {
  const total = document.getElementById("statTotalTemplates");
  const live = document.getElementById("statLiveTemplates");
  if (total) total.textContent = String(TEMPLATES.length);
  if (live) live.textContent = String(TEMPLATES.filter((t) => t.status === "live").length);
}

document.addEventListener("DOMContentLoaded", () => {
  updateStats();
  renderFilters();
  renderTemplates();
  setupModalEvents();
  setupScrollEffects();

  document.getElementById("searchInput")?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderTemplates();
  });
});
