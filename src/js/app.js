import { DRIVE_FOLDERS, FOLDER_ORDER, TOOLS, MILESTONES, PROJECTS, SHOWREEL_BEATS } from './data.js';

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================================
   1. Boot Sequence & Notched Header Rule
   ========================================================================== */

const bootEl = document.getElementById('boot');
const bootFill = document.getElementById('bootFill');
const htmlEl = document.documentElement;

let bootProg = 0;
const bootTimer = setInterval(() => {
  bootProg = Math.min(100, bootProg + 24);
  if (bootFill) bootFill.style.width = `${bootProg}%`;
  if (bootProg >= 100) {
    clearInterval(bootTimer);
    setTimeout(() => {
      bootEl?.classList.add('is-done');
      htmlEl.classList.remove('is-booting');
      htmlEl.classList.add('is-ready');
    }, 160);
  }
}, prefersReduced ? 10 : 70);

function drawHdrRule() {
  const hdr = document.getElementById('hdr');
  const svg = document.getElementById('hdrRule');
  const poly = document.getElementById('hdrRulePath');
  if (!hdr || !svg || !poly) return;
  const w = hdr.clientWidth || window.innerWidth;
  const h = hdr.clientHeight || 68;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const y1 = h - 1;
  const y2 = h - 10;
  const p1 = Math.round(w * 0.24);
  const p2 = Math.round(w * 0.255);
  const p3 = Math.round(w * 0.745);
  const p4 = Math.round(w * 0.76);
  poly.setAttribute('points', `0,${y1} ${p1},${y1} ${p2},${y2} ${p3},${y2} ${p4},${y1} ${w},${y1}`);
}
drawHdrRule();
window.addEventListener('resize', drawHdrRule);

/* Header scroll backdrop + deterministic active nav tracking */
const hdr = document.getElementById('hdr');
const heroStage = document.getElementById('home');
const heroPortrait = document.getElementById('heroPortrait');
const heroWordmark = document.getElementById('wordmark');
const navLinks = Array.from(document.querySelectorAll('.hdr__nav a[data-nav]'));
const navSections = ['universe', 'chrono', 'projects', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

let targetScrollP = 0;
let smoothScrollP = 0;

function updateActiveNav() {
  const y = window.scrollY;
  const vh = window.innerHeight || 900;
  hdr?.classList.toggle('is-scrolled', y > 40);
  if (heroStage) {
    heroStage.style.visibility = y > vh * 1.15 ? 'hidden' : 'visible';
  }
  targetScrollP = Math.max(0, Math.min(1, y / vh));

  const probe = y + vh * 0.35;
  let active = 'home';
  for (const s of navSections) {
    if (probe >= s.offsetTop) active = s.id;
  }
  navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === active));
}
window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('resize', updateActiveNav);
updateActiveNav();

/* Mobile menu */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger?.addEventListener('click', () => {
  const open = mobileMenu.hidden;
  mobileMenu.hidden = !open;
  burger.setAttribute('aria-expanded', String(open));
});
mobileMenu?.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    mobileMenu.hidden = true;
    burger?.setAttribute('aria-expanded', 'false');
  });
});

/* Hero Edge Furniture (arrows & dot grids) */
function fillFurniture() {
  const arrowsL = document.getElementById('arrowsL');
  const arrowsR = document.getElementById('arrowsR');
  [arrowsL, arrowsR].forEach((el) => { if (el) el.innerHTML = '<i></i>'.repeat(6); });
  const dotsTL = document.getElementById('dotsTL');
  const dotsBR = document.getElementById('dotsBR');
  [dotsTL, dotsBR].forEach((el) => { if (el) el.innerHTML = '<i></i>'.repeat(16); });
}
fillFurniture();

/* ==========================================================================
   2. Populate Scene 02 — Creative Universe Tools
   ========================================================================== */

const uniCardsEl = document.getElementById('uniCards');
if (uniCardsEl) {
  uniCardsEl.innerHTML = TOOLS.map((t, idx) => `
    <article class="tool-card" data-depth="${((idx % 3) + 1) * 0.4}" tabindex="0">
      <div class="tool-card__icon" style="color:${t.color}; border-color:${t.color}66; box-shadow: 0 0 22px ${t.color}28;">
        ${t.glyph}
      </div>
      <div class="tool-card__name">${t.name}</div>
      <div class="tool-card__tag">${t.tag}</div>
    </article>
  `).join('');
}

const uniStage = document.getElementById('uniStage');
if (uniStage && !prefersReduced) {
  const cards = Array.from(uniStage.querySelectorAll('.tool-card'));
  uniStage.addEventListener('pointermove', (e) => {
    const r = uniStage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    cards.forEach((card) => {
      const d = parseFloat(card.dataset.depth || '0.5');
      card.style.transform = `translate3d(${nx * 18 * d}px, ${ny * 12 * d}px, 0) rotateY(${nx * 6}deg) rotateX(${-ny * 5}deg)`;
    });
  });
  uniStage.addEventListener('pointerleave', () => {
    cards.forEach((card) => { card.style.transform = ''; });
  });
}

/* ==========================================================================
   3. Populate Scene 03 — Journey Through Time (Interactive Clock Arc)
   ========================================================================== */

const chronoDeck = document.getElementById('chronoDeck');
const cdYear = document.getElementById('cdYear');
const cdTitle = document.getElementById('cdTitle');
const cdDesc = document.getElementById('cdDesc');

let activeYearIdx = 5;
let currentBeamU = 5;
let targetBeamU = 5;

if (chronoDeck) {
  chronoDeck.innerHTML = MILESTONES.map((m, idx) => `
    <button class="year-card ${idx === activeYearIdx ? 'is-active' : ''}" type="button" role="tab"
            aria-selected="${idx === activeYearIdx}" data-idx="${idx}">
      <span class="year-card__yr">${m.year}</span>
      <span class="year-card__tag">${m.short}</span>
      <span class="year-card__txt">${m.brief}</span>
    </button>
  `).join('');

  const yearButtons = Array.from(chronoDeck.querySelectorAll('.year-card'));
  function setActiveYear(idx) {
    activeYearIdx = Math.max(0, Math.min(MILESTONES.length - 1, idx));
    targetBeamU = activeYearIdx;
    const m = MILESTONES[activeYearIdx];
    if (cdYear) cdYear.textContent = m.year;
    if (cdTitle) cdTitle.textContent = m.title;
    if (cdDesc) cdDesc.textContent = m.desc;
    yearButtons.forEach((btn, i) => {
      const act = i === activeYearIdx;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', String(act));
    });
  }

  yearButtons.forEach((btn) => {
    const idx = Number(btn.dataset.idx);
    btn.addEventListener('click', () => setActiveYear(idx));
    btn.addEventListener('pointerenter', () => setActiveYear(idx));
    btn.addEventListener('focus', () => setActiveYear(idx));
  });

  const chronoSec = document.getElementById('chrono');
  chronoSec?.addEventListener('pointermove', (e) => {
    if (window.innerWidth <= 720) return;
    const r = chronoDeck.getBoundingClientRect();
    const rel = (e.clientX - r.left) / r.width;
    if (rel >= -0.05 && rel <= 1.05) {
      const u = Math.max(0, Math.min(5, rel * 5));
      targetBeamU = u;
      const nearest = Math.round(u);
      if (nearest !== activeYearIdx) setActiveYear(nearest);
    }
  });
}

/* ==========================================================================
   4. Populate Scene 04 — Projects Universe + Filters + Dual Player Modal
   ========================================================================== */

const galleryGrid = document.getElementById('galleryGrid');
const galleryCounter = document.getElementById('galleryCounter');
const galleryFiltersEl = document.getElementById('galleryFilters');

if (galleryFiltersEl) {
  const counts = {};
  PROJECTS.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });
  galleryFiltersEl.innerHTML = [
    `<button class="filter-pill is-active" data-filter="all" type="button">All (${PROJECTS.length})</button>`,
    ...FOLDER_ORDER.map((cat) => `<button class="filter-pill" data-filter="${cat}" type="button">${cat} (${counts[cat] || 0})</button>`),
  ].join('');
}

const filterBtns = Array.from(document.querySelectorAll('#galleryFilters .filter-pill'));

if (galleryGrid) {
  galleryGrid.innerHTML = PROJECTS.map((p) => `
    <button class="proj-card" type="button" data-cat="${p.category}" data-id="${p.id}" aria-label="Play ${p.title.replace(/"/g, '&quot;')}">
      <div class="proj-card__bg" style="background: ${p.bg};">
        <img class="proj-card__thumb" src="${p.thumb}" alt="${p.title.replace(/"/g, '&quot;')} thumbnail" loading="lazy" decoding="async" onerror="this.style.display='none'">
      </div>
      <div class="proj-card__play" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
      </div>
      <div class="proj-card__head">
        <span class="proj-card__idx">${p.id}</span>
        <span class="proj-card__cat">${p.category}</span>
      </div>
      <div class="proj-card__foot">
        <h3 class="proj-card__title">${p.title}</h3>
        <p class="proj-card__sub">${p.category} — ${p.role}</p>
      </div>
    </button>
  `).join('');

  if (galleryCounter) galleryCounter.textContent = String(PROJECTS.length).padStart(2, '0');

  const projCards = Array.from(galleryGrid.querySelectorAll('.proj-card'));
  projCards.forEach((card) => {
    card.addEventListener('pointerenter', () => {
      if (galleryCounter) galleryCounter.textContent = card.dataset.id || '01';
    });
    card.addEventListener('click', () => {
      const proj = PROJECTS.find((p) => p.id === card.dataset.id);
      if (proj) openProjectModal(proj);
    });
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      let visibleCount = 0;
      projCards.forEach((c) => {
        const show = f === 'all' || c.dataset.cat === f;
        c.classList.toggle('is-hidden', !show);
        if (show) visibleCount += 1;
      });
      if (galleryCounter) galleryCounter.textContent = String(visibleCount).padStart(2, '0');
    });
  });
}

/* Modal Logic */
const modal = document.getElementById('modal');
const modalCat = document.getElementById('modalCat');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalFoot = document.getElementById('modalFoot');

function openModal() {
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (modalBody) modalBody.innerHTML = ''; // stop video/audio immediately
}
modal?.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

function openProjectModal(p) {
  if (p.localVideo) {
    openShowreelModal();
    return;
  }
  const drivePreviewUrl = `https://drive.google.com/file/d/${p.driveId}/preview`;
  const driveViewUrl = `https://drive.google.com/file/d/${p.driveId}/view`;

  if (modalCat) modalCat.textContent = `${p.id} / ${p.category}`;
  if (modalTitle) modalTitle.textContent = p.title;
  if (modalBody) {
    modalBody.innerHTML = `
      <div class="modal__player" id="modalPlayerBox">
        <iframe
          src="${drivePreviewUrl}"
          title="${p.title}"
          allow="autoplay; fullscreen; encrypted-media"
          allowfullscreen
          loading="eager">
        </iframe>
      </div>
      <p class="modal__audio-note">Tip: All videos have stereo AAC audio. If muted in the embedded player, click the speaker (🔊) icon inside the player bar or use <strong>Open Video in Drive ↗</strong>.</p>
      <p>${p.summary}</p>
      <div class="modal__meta-grid">
        <div class="modal__meta-item"><span>Client</span><strong>${p.client}</strong></div>
        <div class="modal__meta-item"><span>Role</span><strong>${p.role}</strong></div>
        <div class="modal__meta-item"><span>Stack</span><strong>${p.tools}</strong></div>
      </div>
    `;
  }
  if (modalFoot) {
    modalFoot.innerHTML = `
      <a class="cta-btn cta-btn--primary" href="${driveViewUrl}" target="_blank" rel="noopener noreferrer">
        <span>Open Video in Drive ↗</span>
      </a>
      <a class="cta-btn cta-btn--ghost" href="${p.link}" target="_blank" rel="noopener noreferrer">
        <span>${p.category} Folder</span>
      </a>
      <button class="cta-btn cta-btn--ghost" type="button" id="modalCloseBtn">Close</button>
    `;
    modalFoot.querySelector('#modalCloseBtn')?.addEventListener('click', closeModal);
  }
  openModal();
}

function openShowreelModal() {
  if (modalCat) modalCat.textContent = 'Showreel — 40s · 1280×720 · 48kHz Stereo';
  if (modalTitle) modalTitle.textContent = 'Sarath TC — Showreel 2026';
  if (modalBody) {
    modalBody.innerHTML = `
      <div class="modal__player">
        <video controls playsinline autoplay preload="metadata" poster="public/img/thumbs/showreel_2026.jpg">
          <source src="public/video/showreel_2026.mp4" type="video/mp4">
        </video>
      </div>
      <p>High-energy 40-second showreel combining C-DIT government campaigns, commercials, vertical 9:16 AI reels, music videos, and DaVinci Resolve color grades.</p>
      <div class="reel-timeline">
        ${SHOWREEL_BEATS.map(([t, d]) => `<div class="reel-beat"><span>${t}</span>${d}</div>`).join('')}
      </div>
    `;
  }
  if (modalFoot) {
    modalFoot.innerHTML = `
      <a class="cta-btn cta-btn--primary" href="public/video/showreel_2026.mp4" download="Sarath_TC_Showreel_2026.mp4">
        <span>Download Showreel MP4</span>
      </a>
      <a class="cta-btn cta-btn--ghost" href="${DRIVE_FOLDERS.root}" target="_blank" rel="noopener noreferrer">
        <span>Browse Drive Assets</span>
      </a>
      <button class="cta-btn cta-btn--ghost" type="button" id="modalCloseBtn">Close</button>
    `;
    modalFoot.querySelector('#modalCloseBtn')?.addEventListener('click', closeModal);
  }
  openModal();
}
document.getElementById('openShowreelBtn')?.addEventListener('click', openShowreelModal);
document.getElementById('openShowreelBtn2')?.addEventListener('click', openShowreelModal);

/* Copy email button */
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyHint = document.getElementById('copyHint');
copyEmailBtn?.addEventListener('click', async () => {
  const email = copyEmailBtn.dataset.email || 'sarath1sid@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    if (copyHint) copyHint.textContent = 'Copied!';
    setTimeout(() => { if (copyHint) copyHint.textContent = 'Copy'; }, 2000);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

/* ==========================================================================
   5. Live Neon-Blue Atmospheric Canvases + Scroll Parallax Zoom Engine
   ========================================================================== */

function setupCanvas(id) {
  const c = document.getElementById(id);
  if (!c) return null;
  const ctx = c.getContext('2d');
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = c.getBoundingClientRect();
    c.width = Math.max(1, Math.floor(r.width * dpr));
    c.height = Math.max(1, Math.floor(r.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);
  return { c, ctx };
}

const heroC = setupCanvas('heroCanvas');
const uniC = setupCanvas('uniCanvas');
const chronoC = setupCanvas('chronoCanvas');
const finC = setupCanvas('finCanvas');

const pointer = { x: 0.5, y: 0.5 };
window.addEventListener('pointermove', (e) => {
  pointer.x = e.clientX / window.innerWidth;
  pointer.y = e.clientY / window.innerHeight;
}, { passive: true });

function makeEmbers(count) {
  return Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.7 + Math.random() * 2.1,
    vx: (Math.random() - 0.5) * 0.00018,
    vy: -(0.00018 + Math.random() * 0.00048),
    a: 0.18 + Math.random() * 0.55,
  }));
}
const heroEmbers = makeEmbers(48);
const uniEmbers = makeEmbers(52);
const finEmbers = makeEmbers(44);

function drawEmbers(ctx, w, h, list, t, hue = '0,212,255') {
  list.forEach((p, i) => {
    if (!prefersReduced) {
      p.x += p.vx + Math.sin(t * 0.6 + i) * 0.00004;
      p.y += p.vy;
      if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
      if (p.x < -0.02) p.x = 1.02;
      if (p.x > 1.02) p.x = -0.02;
    }
    const g = ctx.createRadialGradient(p.x * w, p.y * h, 0, p.x * w, p.y * h, p.r * 4);
    g.addColorStop(0, `rgba(225,250,255,${p.a})`);
    g.addColorStop(0.35, `rgba(${hue},${p.a * 0.78})`);
    g.addColorStop(1, `rgba(${hue},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p.x * w, p.y * h, p.r * 4, 0, Math.PI * 2);
    ctx.fill();
  });
}

function render(now) {
  const t = now * 0.001;

  // Smooth scroll parallax zoom on cutout portrait & 3D metallic wordmark
  smoothScrollP += (targetScrollP - smoothScrollP) * 0.09;
  if (htmlEl.classList.contains('is-ready')) {
    const zoom = 1 + smoothScrollP * 0.48;
    const pY = -smoothScrollP * 44;
    const pXShift = (pointer.x - 0.5) * 14;
    if (heroPortrait) {
      heroPortrait.style.transform = `translate3d(calc(-50% + ${pXShift.toFixed(1)}px), ${pY.toFixed(1)}px, 0) scale(${zoom.toFixed(3)})`;
    }
    if (heroWordmark) {
      const wScale = 1 - smoothScrollP * 0.08;
      const wY = smoothScrollP * 32;
      heroWordmark.style.transform = `translate3d(${(-pXShift * 0.4).toFixed(1)}px, ${wY.toFixed(1)}px, 0) scale(${wScale.toFixed(3)})`;
    }
  }

  // 1) Hero neon-blue glow + particles
  if (heroC) {
    const w = heroC.c.clientWidth;
    const h = heroC.c.clientHeight;
    const ctx = heroC.ctx;
    ctx.clearRect(0, 0, w, h);
    const gx = w * (0.5 + (pointer.x - 0.5) * 0.18);
    const gy = h * (0.5 + (pointer.y - 0.5) * 0.14);
    const rad = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(w, h) * 0.48);
    rad.addColorStop(0, 'rgba(0, 212, 255, 0.28)');
    rad.addColorStop(0.5, 'rgba(0, 102, 255, 0.1)');
    rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);
    drawEmbers(ctx, w, h, heroEmbers, t);
  }

  // 2) Creative Universe orbiting neon-blue energy ribbon + embers
  if (uniC) {
    const w = uniC.c.clientWidth;
    const h = uniC.c.clientHeight;
    const ctx = uniC.ctx;
    ctx.clearRect(0, 0, w, h);
    drawEmbers(ctx, w, h, uniEmbers, t);
    ctx.save();
    ctx.beginPath();
    const segs = 90;
    for (let i = 0; i <= segs; i++) {
      const f = i / segs;
      const ang = t * 0.55 + f * Math.PI * 1.45;
      const rx = w * 0.36;
      const ry = h * 0.18;
      const x = w * 0.5 + Math.cos(ang) * rx;
      const y = h * 0.52 + Math.sin(ang * 1.15) * ry;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.55)';
    ctx.lineWidth = 2.6;
    ctx.shadowColor = '#00d4ff';
    ctx.shadowBlur = 20;
    ctx.stroke();
    ctx.restore();
  }

  // 3) Journey Through Time — Giant Clock + Volumetric Neon-Blue Light Beam
  if (chronoC) {
    const w = chronoC.c.clientWidth;
    const h = chronoC.c.clientHeight;
    const ctx = chronoC.ctx;
    ctx.clearRect(0, 0, w, h);

    currentBeamU += (targetBeamU - currentBeamU) * 0.085;

    const cx = w * 0.52;
    const fy = h * 0.9;
    ctx.save();
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath();
      ctx.ellipse(cx, fy, w * (0.12 + i * 0.095), h * (0.04 + i * 0.032), 0, 0, Math.PI * 2);
      ctx.strokeStyle = i === 2 ? 'rgba(0, 229, 255, 0.34)' : 'rgba(130, 210, 255, 0.12)';
      ctx.lineWidth = i === 2 ? 1.5 : 1;
      ctx.stroke();
    }
    ctx.restore();

    const px = w * 0.72;
    const py = h * 0.08;
    const clockR = Math.min(w, h) * 0.44;
    ctx.save();
    ctx.beginPath();
    ctx.arc(px, py, clockR, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(120, 220, 255, 0.24)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const inner = i % 4 === 0 ? clockR - 14 : clockR - 7;
      ctx.beginPath();
      ctx.moveTo(px + Math.cos(a) * inner, py + Math.sin(a) * inner);
      ctx.lineTo(px + Math.cos(a) * clockR, py + Math.sin(a) * clockR);
      ctx.strokeStyle = i % 4 === 0 ? 'rgba(160, 235, 255, 0.45)' : 'rgba(120, 210, 255, 0.16)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    const startX = w * 0.12;
    const endX = w * 0.88;
    const tx = startX + (endX - startX) * (currentBeamU / 5);
    const ty = h * 0.56;
    const ang = Math.atan2(ty - py, tx - px);

    const spread = 0.085;
    const beamLen = Math.hypot(tx - px, ty - py) * 1.15;
    const grad = ctx.createLinearGradient(px, py, tx, ty);
    grad.addColorStop(0, 'rgba(0, 229, 255, 0.55)');
    grad.addColorStop(0.55, 'rgba(0, 140, 255, 0.24)');
    grad.addColorStop(1, 'rgba(0, 140, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + Math.cos(ang - spread) * beamLen, py + Math.sin(ang - spread) * beamLen);
    ctx.lineTo(px + Math.cos(ang + spread) * beamLen, py + Math.sin(ang + spread) * beamLen);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(tx, ty);
    ctx.strokeStyle = 'rgba(220, 248, 255, 0.94)';
    ctx.lineWidth = 2.6;
    ctx.shadowColor = '#00d4ff';
    ctx.shadowBlur = 16;
    ctx.stroke();

    const compAng = ang + 1.05;
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + Math.cos(compAng) * clockR * 0.65, py + Math.sin(compAng) * clockR * 0.65);
    ctx.strokeStyle = 'rgba(160, 225, 255, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    const ball = ctx.createRadialGradient(px - 4, py - 4, 2, px, py, 18);
    ball.addColorStop(0, '#f0fbff');
    ball.addColorStop(0.5, '#00d4ff');
    ball.addColorStop(1, '#023b70');
    ctx.fillStyle = ball;
    ctx.beginPath();
    ctx.arc(px, py, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 4) Finale atmospheric embers
  if (finC) {
    const w = finC.c.clientWidth;
    const h = finC.c.clientHeight;
    const ctx = finC.ctx;
    ctx.clearRect(0, 0, w, h);
    drawEmbers(ctx, w, h, finEmbers, t, '0,212,255');
  }

  if (!prefersReduced) requestAnimationFrame(render);
}
requestAnimationFrame(render);
