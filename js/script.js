/* =========================================================
   DATA UTAMA — TINGGAL EDIT BAGIAN INI SESUAI DATA ASLIMU
   ========================================================= */
const EDUCATION = [
  {
    org: "Universitas Pendidikan Indonesia Kampus di Purwakarta",
    role: "Pendidikan Sistem & Teknologi Informasi (PSTI)",
    sub: "Mahasiswa Aktif",
    tag: "Undergraduate",
    year: "2025 – Sekarang",
  },
  {
    org: "SMAN BABAKANCIKAO",
    role: "IPS",
    sub: "Sekolah Menengah Atas Negeri",
    tag: "Alumni",
    year: "2021 – 2024",
  },
];

const EXPERIENCE = [
  {
    org: "Perangkat Pemilu 2026",
    role: "Kepala HUMAS",
    sub: "Pemilu BEM & DPM · Koordinasi Internal Kampus",
    tag: "Leadership",
    year: "2026",
  },
  {
    org: "HIMA PSTI – Departemen MIKAT",
    role: "HUMAS (Bidang Mitra) · MIKASI ESTIFEST 2026",
    sub: "Outreach SMA di Kota Purwakarta",
    tag: "Organization",
    year: "2026",
  },
  {
    org: "Analisis & Perancangan Sistem Informasi",
    role: "Tim Testing (QA) · Web Game Pembelajaran SD",
    sub: "Proyek Mata Kuliah",
    tag: "QA Testing",
    year: "Akademik",
  },
  {
    org: "Supply Chain Management",
    role: "Business Analyst · Website Villa Saung Hibar",
    sub: "Proyek Mata Kuliah",
    tag: "Analysis",
    year: "Akademik",
  },
];

const PROJECTS = [
  {
    id: "villa",
    category: "tech",
    badge: "Supply Chain Management",
    title: "Website Informasi Villa Saung Hibar",
    role: "Business Analyst",
    summary:
      "Wawancara langsung ke lokasi, pengolahan data, perancangan flowchart, dan penyusunan outline UI/UX untuk tim desain.",
    tasks: [
      "Mencari informasi melalui wawancara dan kunjungan langsung ke Villa Saung Hibar.",
      "Mengolah data dan menarik kesimpulan konten yang masuk ke dalam website.",
      "Menyusun flowchart alur informasi berdasarkan hasil olah data.",
      "Membuat outline panduan untuk tim UI/UX (bentuk, ukuran, gaya font, dan elemen desain lainnya).",
    ],
    svg: `<svg viewBox="0 0 360 120" width="100%" height="120" aria-hidden="true">
      <rect x="8" y="38" width="76" height="44" rx="10" fill="#1e3a8a" stroke="#60a5fa"/>
      <text x="46" y="64" text-anchor="middle" fill="#fff" font-size="11" font-family="Inter">Observasi</text>
      <path d="M84 60 H102" stroke="#60a5fa" stroke-width="2"/>
      <rect x="102" y="38" width="74" height="44" rx="10" fill="#172554" stroke="#60a5fa"/>
      <text x="139" y="64" text-anchor="middle" fill="#fff" font-size="11" font-family="Inter">Olah Data</text>
      <path d="M176 60 H194" stroke="#60a5fa" stroke-width="2"/>
      <rect x="194" y="38" width="74" height="44" rx="10" fill="#1e3a8a" stroke="#60a5fa"/>
      <text x="231" y="64" text-anchor="middle" fill="#fff" font-size="11" font-family="Inter">Flowchart</text>
      <path d="M268 60 H286" stroke="#60a5fa" stroke-width="2"/>
      <rect x="286" y="38" width="66" height="44" rx="10" fill="#2563eb"/>
      <text x="319" y="64" text-anchor="middle" fill="#fff" font-size="11" font-family="Inter">UI/UX Brief</text>
    </svg>`,
  },
  {
    id: "game-sd",
    category: "tech",
    badge: "Analisis & Perancangan Sistem Informasi",
    title: "Website Game Pembelajaran Siswa SD",
    role: "Tim Testing (Quality Assurance)",
    summary:
      "Menguji fungsionalitas website game edukasi buatan tim programming dan mencatat setiap kesalahan atau error.",
    tasks: [
      "Mencoba seluruh alur dan fitur website game pembelajaran siswa SD.",
      "Mengidentifikasi kesalahan (bug) atau error teknis selama pengujian.",
      "Melaporkan temuan uji agar tim programming bisa melakukan perbaikan sebelum dipakai siswa.",
    ],
    svg: `<svg viewBox="0 0 360 120" width="100%" height="120" aria-hidden="true">
      <rect x="46" y="16" width="268" height="88" rx="12" fill="#0f172a" stroke="#334155"/>
      <rect x="64" y="34" width="16" height="16" rx="4" fill="#2563eb"/>
      <path d="M68 42 l3 3 6-6" stroke="#fff" stroke-width="2" fill="none"/>
      <rect x="92" y="38" width="140" height="8" rx="4" fill="#64748b"/>
      <rect x="248" y="35" width="46" height="14" rx="7" fill="#166534"/>
      <text x="271" y="45" text-anchor="middle" fill="#bbf7d0" font-size="8" font-family="Inter">PASS</text>
      <rect x="64" y="64" width="16" height="16" rx="4" fill="#1d4ed8"/>
      <path d="M68 72 l3 3 6-6" stroke="#fff" stroke-width="2" fill="none"/>
      <rect x="92" y="68" width="118" height="8" rx="4" fill="#64748b"/>
      <rect x="248" y="65" width="46" height="14" rx="7" fill="#991b1b"/>
      <text x="271" y="75" text-anchor="middle" fill="#fecaca" font-size="8" font-family="Inter">BUG LOG</text>
    </svg>`,
  },
  {
    id: "Mikasi ",
    category: "org",
    badge: "HIMA PSTI – Departemen MIKAT",
    title: "MIKASI ESTIFEST 2026",
    role: "HUMAS (Bidang Mitra)",
    summary:
      "Menjaring peserta lomba tingkat umum dengan mendatangi langsung sekolah-sekolah SMA di Kota Purwakarta.",
    tasks: [
      "Membangun komunikasi kemitraan dengan pihak sekolah SMA di Kota Purwakarta.",
      "Mensosialisasikan informasi lomba umum MIKASI ESTIFEST 2026.",
      "Mendorong partisipasi dan pendaftaran peserta dari lingkungan pelajar.",
    ],
    svg: `<svg viewBox="0 0 360 120" width="100%" height="120" aria-hidden="true">
      <circle cx="180" cy="60" r="24" fill="#2563eb"/>
      <text x="180" y="64" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="Inter">MIKASI</text>
      <line x1="156" y1="60" x2="88" y2="30" stroke="#60a5fa" stroke-dasharray="4 4"/>
      <line x1="156" y1="60" x2="88" y2="90" stroke="#60a5fa" stroke-dasharray="4 4"/>
      <line x1="204" y1="60" x2="272" y2="30" stroke="#60a5fa" stroke-dasharray="4 4"/>
      <line x1="204" y1="60" x2="272" y2="90" stroke="#60a5fa" stroke-dasharray="4 4"/>
      <rect x="34" y="18" width="58" height="24" rx="8" fill="#1e293b" stroke="#60a5fa"/>
      <text x="63" y="34" text-anchor="middle" fill="#e2e8f0" font-size="9" font-family="Inter">SMA 1</text>
      <rect x="34" y="78" width="58" height="24" rx="8" fill="#1e293b" stroke="#60a5fa"/>
      <text x="63" y="94" text-anchor="middle" fill="#e2e8f0" font-size="9" font-family="Inter">SMA 2</text>
      <rect x="268" y="18" width="58" height="24" rx="8" fill="#1e293b" stroke="#60a5fa"/>
      <text x="297" y="34" text-anchor="middle" fill="#e2e8f0" font-size="9" font-family="Inter">SMA 3</text>
      <rect x="268" y="78" width="58" height="24" rx="8" fill="#1e293b" stroke="#60a5fa"/>
      <text x="297" y="94" text-anchor="middle" fill="#e2e8f0" font-size="9" font-family="Inter">Mitra</text>
    </svg>`,
  },
  {
    id: "pemilu",
    category: "org",
    badge: "Pemilu BEM & DPM 2026",
    title: "Perangkat Pemilu 2026",
    role: "Kepala HUMAS",
    summary:
      "Mengorganisir tupoksi divisi HUMAS untuk komunikasi internal kepada Wakil Direktur, KAPRODI, dan Mahasiswa.",
    tasks: [
      "Memimpin dan memastikan seluruh tupoksi divisi HUMAS berjalan lancar.",
      "Menjalin komunikasi resmi kepada Wakil Direktur dan dosen di semua program studi.",
      "Menyampaikan informasi pemilihan umum Ketua & Wakil BEM serta Ketua Umum & Wakil DPM kepada mahasiswa.",
    ],
    svg: `<svg viewBox="0 0 360 120" width="100%" height="120" aria-hidden="true">
      <rect x="115" y="12" width="130" height="30" rx="8" fill="#2563eb"/>
      <text x="180" y="31" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="Inter">Kepala HUMAS</text>
      <line x1="180" y1="42" x2="180" y2="62" stroke="#60a5fa" stroke-width="2"/>
      <line x1="65" y1="62" x2="295" y2="62" stroke="#60a5fa" stroke-width="2"/>
      <line x1="65" y1="62" x2="65" y2="76" stroke="#60a5fa" stroke-width="2"/>
      <line x1="180" y1="62" x2="180" y2="76" stroke="#60a5fa" stroke-width="2"/>
      <line x1="295" y1="62" x2="295" y2="76" stroke="#60a5fa" stroke-width="2"/>
      <rect x="18" y="76" width="94" height="28" rx="8" fill="#1e293b" stroke="#60a5fa"/>
      <text x="65" y="94" text-anchor="middle" fill="#e2e8f0" font-size="9" font-family="Inter">Wakil Direktur</text>
      <rect x="133" y="76" width="94" height="28" rx="8" fill="#1e293b" stroke="#60a5fa"/>
      <text x="180" y="94" text-anchor="middle" fill="#e2e8f0" font-size="9" font-family="Inter">Dosen Prodi</text>
      <rect x="248" y="76" width="94" height="28" rx="8" fill="#1e293b" stroke="#60a5fa"/>
      <text x="295" y="94" text-anchor="middle" fill="#e2e8f0" font-size="9" font-family="Inter">Mahasiswa</text>
    </svg>`,
  },
];

/* ===== FALLBACK SVG JIKA FOTO ASLI BELUM DIMASUKKAN KE assets/ ===== */
function makePlaceholder(label, bg1, bg2, accent) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 480'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${bg1}'/><stop offset='100%' stop-color='${bg2}'/></linearGradient></defs>
    <rect width='360' height='480' fill='url(%23g)'/>
    <circle cx='180' cy='175' r='64' fill='${accent}' opacity='0.88'/>
    <path d='M65 445 C75 305, 285 305, 295 445 Z' fill='${accent}' opacity='0.88'/>
    <text x='180' y='45' text-anchor='middle' fill='%23e2e8f0' font-family='sans-serif' font-size='15' font-weight='700'>${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${svg}`;
}

const foto1 = document.getElementById("foto-1");
const foto2 = document.getElementById("foto-2");
foto1.onerror = () => {
  foto1.onerror = null;
  foto1.src = makePlaceholder("Simpan assets/foto-1.png", "%230f172a", "%231e293b", "%23334155");
};
foto2.onerror = () => {
  foto2.onerror = null;
  foto2.src = makePlaceholder("Simpan assets/foto-2.png", "%231d4ed8", "%230ea5e9", "%23ffffff");
};

/* ===== FLOATING NAVBAR & MASKOT ===== */
const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const navIndicator = document.getElementById("nav-indicator");
const navMascot = document.getElementById("nav-mascot");

function setActiveNav(linkEl) {
  navLinks.forEach((b) => b.classList.remove("active"));
  linkEl.classList.add("active");
  const left = linkEl.offsetLeft;
  const width = linkEl.offsetWidth;
  navIndicator.style.left = `${left}px`;
  navIndicator.style.width = `${width}px`;
  navMascot.style.left = `${left + width / 2}px`;
}

navLinks.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.target);
    if (target) target.scrollIntoView({ behavior: "smooth" });
    setActiveNav(btn);
  });
});

document.querySelectorAll("[data-scroll-to]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.scrollTo);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

window.addEventListener("load", () => setActiveNav(navLinks[0]));
window.addEventListener("resize", () => {
  const active = document.querySelector(".nav-link.active") || navLinks[0];
  setActiveNav(active);
});

/* ===== PARALLAX HERO, GATE PORTOFOLIO, & ACTIVE SCROLL TAB ===== */
const heroBg = document.getElementById("hero-bg");
const heroTitle = document.getElementById("hero-title");
const heroHint = document.getElementById("hero-hint");
const gateWord = document.getElementById("gate-word");
const gateSection = document.getElementById("portfolio-gate");
const heroTrack = document.getElementById("home");

function onScroll() {
  const y = window.scrollY;
  const maxHero = Math.max(1, heroTrack.offsetHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, y / maxHero));

  heroBg.style.transform = `scale(${1.05 + progress * 0.1}) translateY(${progress * 55}px)`;
  heroTitle.style.opacity = `${0.12 + progress * 0.88}`;
  heroTitle.style.transform = `translateY(${48 - progress * 48}px) scale(${0.92 + progress * 0.1})`;
  heroHint.style.opacity = `${Math.max(0, 1 - progress * 3)}`;

  const gateRect = gateSection.getBoundingClientRect();
  const shift = (gateRect.top - window.innerHeight * 0.4) * 0.22;
  gateWord.style.transform = `rotate(-4deg) translateX(${shift}px)`;

  const sectionsMap = [
    { id: "home", nav: "home" },
    { id: "about", nav: "about" },
    { id: "portfolio-gate", nav: "portfolio" },
    { id: "portfolio", nav: "portfolio" },
    { id: "contact", nav: "contact" },
  ];
  let current = "home";
  sectionsMap.forEach((item) => {
    const el = document.getElementById(item.id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
      current = item.nav;
    }
  });
  const matched = navLinks.find((b) => b.dataset.target === current);
  if (matched && !matched.classList.contains("active")) setActiveNav(matched);
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ===== TOMBOL NAIK / TURUN KANAN ===== */
const sectionIds = ["home", "about", "experience", "folders", "portfolio-gate", "portfolio", "contact"];
function jumpSection(dir) {
  let activeIdx = 0;
  sectionIds.forEach((id, idx) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) activeIdx = idx;
  });
  const nextIdx = Math.min(sectionIds.length - 1, Math.max(0, activeIdx + dir));
  document.getElementById(sectionIds[nextIdx]).scrollIntoView({ behavior: "smooth" });
}
document.getElementById("btn-prev").addEventListener("click", () => jumpSection(-1));
document.getElementById("btn-next").addEventListener("click", () => jumpSection(1));

/* ===== REVEAL ANIMATION 4 ARAH ===== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.16 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ===== EFEK SENTER FOTO ===== */
const spotlight = document.getElementById("photo-spotlight");
function updateSpotlight(clientX, clientY) {
  const rect = spotlight.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  spotlight.style.setProperty("--mx", `${x}px`);
  spotlight.style.setProperty("--my", `${y}px`);
  spotlight.style.setProperty("--r", "105px");
  spotlight.classList.add("is-hovering");
}

spotlight.addEventListener("mousemove", (e) => updateSpotlight(e.clientX, e.clientY));
spotlight.addEventListener("mouseleave", () => {
  spotlight.style.setProperty("--r", "0px");
  spotlight.classList.remove("is-hovering");
});
spotlight.addEventListener("touchmove", (e) => {
  const t = e.touches[0];
  if (t) updateSpotlight(t.clientX, t.clientY);
}, { passive: true });
spotlight.addEventListener("touchend", () => {
  spotlight.style.setProperty("--r", "0px");
  spotlight.classList.remove("is-hovering");
});

/* ===== RENDER TIMELINE EDUCATION & EXPERIENCE ===== */
function renderTimeline(containerId, items) {
  const wrap = document.getElementById(containerId);
  wrap.innerHTML = items
    .map(
      (item, idx) => `
      <article class="timeline-item ${idx === 0 ? "active" : ""}">
        <span class="timeline-num">${idx + 1}</span>
        <div class="timeline-body">
          <div class="timeline-top">
            <span class="timeline-org">${item.org}</span>
            <span class="year-badge">${item.year}</span>
          </div>
          <div class="timeline-role">${item.role}</div>
          <div class="timeline-meta">
            <span>${item.sub}</span>
            <span class="pill-tag">${item.tag}</span>
          </div>
        </div>
      </article>`
    )
    .join("");

  const cards = wrap.querySelectorAll(".timeline-item");
  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      cards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
    });
    card.addEventListener("click", () => {
      cards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
    });
  });

  wrap.addEventListener("scroll", () => {
    const center = wrap.getBoundingClientRect().top + wrap.clientHeight * 0.35;
    let closest = cards[0];
    let minDist = Infinity;
    cards.forEach((c) => {
      const dist = Math.abs(c.getBoundingClientRect().top - center);
      if (dist < minDist) {
        minDist = dist;
        closest = c;
      }
    });
    cards.forEach((c) => c.classList.remove("active"));
    if (closest) closest.classList.add("active");
  });
}

renderTimeline("edu-list", EDUCATION);
renderTimeline("exp-list", EXPERIENCE);

/* ===== RENDER PROYEK & FILTER ===== */
const projectsGrid = document.getElementById("projects-grid");
document.getElementById("count-projects").textContent = PROJECTS.length;

function renderProjects(filter = "all") {
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  projectsGrid.innerHTML = list
    .map(
      (p) => `
      <article class="project-card">
        <div class="project-thumb">${p.svg}</div>
        <div class="project-body">
          <span class="project-badge">${p.badge}</span>
          <h3>${p.title}</h3>
          <div class="project-role">${p.role}</div>
          <p class="project-desc">${p.summary}</p>
          <button class="btn-outline btn-sm" data-open-project="${p.id}">Lihat Detail</button>
        </div>
      </article>`
    )
    .join("");

  projectsGrid.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject));
  });
}
renderProjects();

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

/* ===== MODAL PROYEK, CV, & FOLDER ===== */
const projectModal = document.getElementById("project-modal");
const cvModal = document.getElementById("cv-modal");
const folderModal = document.getElementById("folder-modal");

function openProjectModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;
  document.getElementById("pm-badge").textContent = p.badge;
  document.getElementById("pm-title").textContent = p.title;
  document.getElementById("pm-sub").textContent = p.role;
  document.getElementById("pm-visual").innerHTML = p.svg;
  document.getElementById("pm-desc").textContent = p.summary;
  document.getElementById("pm-tasks").innerHTML = p.tasks.map((t) => `<li>${t}</li>`).join("");
  projectModal.hidden = false;
}

document.getElementById("btn-open-cv").addEventListener("click", () => {
  cvModal.hidden = false;
});

document.querySelectorAll(".folder-card").forEach((card) => {
  card.addEventListener("click", () => {
    const type = card.dataset.folder;
    if (type === "projects") {
      document.getElementById("portfolio").scrollIntoView({ behavior: "smooth" });
      return;
    }
    const label = type === "certificates" ? "Certificates" : "Awards";
    document.getElementById("fm-title").textContent = `Folder ${label}`;
    document.getElementById("fm-desc").textContent =
      `Isi folder ${label} masih disiapkan. Nanti kamu tinggal menambahkan daftar itemnya di js/script.js.`;
    folderModal.hidden = false;
  });
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => btn.closest(".modal-backdrop").hidden = true);
});
document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.hidden = true;
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    [projectModal, cvModal, folderModal].forEach((m) => (m.hidden = true));
  }
});