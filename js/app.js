// =========================================================
// APPLICATION STATE
// =========================================================
let currentLang = 'es';
let currentArchiveFilter = 'ALL';

// =========================================================
// RENDERERS: RIBBONS, SERVICES, TESTIMONIALS, FAQ, ARCHIVE
// =========================================================
function renderRibbons() {
  const wordsEs = ['DISEÑO WEB', 'BRANDING', 'FRAMER EXPERT', 'E-COMMERCE', 'UX / UI', 'ESTRATEGIA DIGITAL'];
  const wordsEn = ['WEB DESIGN', 'BRANDING', 'FRAMER EXPERT', 'E-COMMERCE', 'UX / UI', 'DIGITAL STRATEGY'];
  const words = currentLang === 'en' ? wordsEn : wordsEs;

  const kineticTrack = document.getElementById('kineticRibbonTrack');
  const archiveKineticTrack = document.getElementById('archiveKineticRibbonTrack');
  const itemsHtml = [...words, ...words, ...words, ...words].map(w => `
    <span class="inline-flex items-center gap-6 sm:gap-8 px-4 sm:px-6 font-mono text-sm sm:text-base uppercase tracking-[0.22em] text-textSecondary">
      <span>${w}</span>
      <span class="marquee-symbol-spin inline-block text-[#FF2E2E] text-lg leading-none">✦</span>
    </span>
  `).join('');

  if (kineticTrack) {
    kineticTrack.innerHTML = itemsHtml;
  }
  if (archiveKineticTrack) {
    archiveKineticTrack.innerHTML = itemsHtml;
  }

  const crossedTrack = document.getElementById('heroCrossedRibbonTrack');
  if (crossedTrack) {
    const crossedHtml = [...words, ...words, ...words, ...words].map(w => `
      <span class="inline-flex items-center gap-5 px-4 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-zinc-200 whitespace-nowrap shrink-0">
        <span>${w}</span>
        <span class="text-[#FF2E2E]">●</span>
      </span>
    `).join('');
    crossedTrack.innerHTML = crossedHtml;
  }
}

function renderServices() {
  const container = document.getElementById('servicesStackList');
  if (!container) return;
  const list = SERVICES_DATA[currentLang] || SERVICES_DATA.es;

  container.innerHTML = list.map((item, idx) => {
    const isLastHighlight = Boolean(item.highlight);
    const topOffset = 104 + idx * 16;

    if (isLastHighlight) {
      return `
        <article style="top: ${topOffset}px"
          class="service-stack-card sticky rounded-[24px] bg-[#FF2E2E] border border-white/15 p-6 sm:p-9 shadow-2xl shadow-black/60 text-white">
          <div class="flex items-center justify-between gap-4 mb-6">
            <div class="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-white">
              <span>${item.num}</span>
              <span class="w-6 h-[1px] bg-white/50"></span>
              <span>${item.code}</span>
            </div>
            <button type="button" onclick="openBriefModal()" aria-label="${item.title}"
              class="w-10 h-10 rounded-full bg-[#111113] text-white flex items-center justify-center hover:scale-105 transition-transform cursor-pointer">
              ↗
            </button>
          </div>

          <h3 class="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mb-3">
            ${item.title}
          </h3>
          <p class="text-sm sm:text-base text-white/95 leading-relaxed max-w-2xl mb-6">
            ${item.desc}
          </p>

          <div class="pt-5 border-t border-white/25 flex flex-wrap gap-2">
            ${item.tags.map(t => `
              <span class="px-3 py-1 rounded-full bg-black/20 border border-white/25 font-mono text-[11px] text-white">
                ${t}
              </span>
            `).join('')}
          </div>
        </article>
      `;
    }

    return `
      <article style="top: ${topOffset}px"
        class="service-stack-card sticky rounded-[24px] bg-surface border border-borderHairline hover:border-zinc-700 p-6 sm:p-9 shadow-2xl shadow-black/60">
        <div class="flex items-center justify-between gap-4 mb-6">
          <div class="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-textMuted">
            <span class="text-textPrimary">${item.num}</span>
            <span class="w-6 h-[1px] bg-borderHairline"></span>
            <span>${item.code}</span>
          </div>
          <button type="button" onclick="openBriefModal()" aria-label="${item.title}"
            class="w-10 h-10 rounded-full bg-bgBase border border-borderHairline text-textPrimary hover:bg-textPrimary hover:text-bgBase flex items-center justify-center transition-colors cursor-pointer">
            ↗
          </button>
        </div>

        <h3 class="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-textPrimary mb-3">
          ${item.title}
        </h3>
        <p class="text-sm sm:text-base text-textSecondary leading-relaxed max-w-2xl mb-6">
          ${item.desc}
        </p>

        <div class="pt-5 border-t border-borderHairline flex flex-wrap gap-2">
          ${item.tags.map(t => `
            <span class="px-3 py-1 rounded-full bg-bgBase border border-borderHairline font-mono text-[11px] text-textSecondary">
              ${t}
            </span>
          `).join('')}
        </div>
      </article>
    `;
  }).join('');
}

function renderTestimonials() {
  const row1 = document.getElementById('tickerRow1');
  const row2 = document.getElementById('tickerRow2');
  if (!row1 || !row2) return;

  const items = TESTIMONIALS_DATA[currentLang] || TESTIMONIALS_DATA.es;
  const firstGroup = items.slice(0, 5);
  const secondGroup = items.slice(5, 10);

  const buildCard = (t) => `
    <article class="w-[310px] sm:w-[390px] shrink-0 bg-[#111113] text-textPrimary border border-black/20 rounded-[22px] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-xl shadow-black/25">
      <p class="text-sm sm:text-base text-textPrimary/95 leading-relaxed font-normal">
        ${t.quote}
      </p>
      <div class="flex items-center justify-between pt-4 border-t border-borderHairline">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-full bg-gradient-to-br ${t.avatarBg} border border-white/15 flex items-center justify-center shrink-0">
            <span class="font-mono text-[11px] font-semibold text-white tracking-wider">${t.initials}</span>
          </div>
          <p class="text-xs sm:text-sm font-semibold text-textPrimary">${t.author}</p>
        </div>
        <span class="text-yellow-400 font-mono text-xs">★★★★★</span>
      </div>
    </article>
  `;

  row1.innerHTML = [...firstGroup, ...firstGroup].map(buildCard).join('');
  row2.innerHTML = [...secondGroup, ...secondGroup].map(buildCard).join('');
}

function renderFaq() {
  const items = FAQ_DATA[currentLang] || FAQ_DATA.es;
  const buildFaqHtml = (cardSurfaceClass) => items.map((item, idx) => `
    <div class="faq-item ${idx === 0 ? 'open' : ''} ${cardSurfaceClass} border border-borderHairline rounded-[20px] transition-colors hover:border-zinc-700">
      <button type="button" onclick="toggleFaqItem(this)"
        class="w-full px-6 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer">
        <div class="flex items-baseline gap-4">
          <span class="font-mono text-xs text-[#FF2E2E] shrink-0">${item.num}</span>
          <span class="text-base sm:text-lg font-semibold text-textPrimary leading-snug">${item.q}</span>
        </div>
        <span class="faq-icon w-8 h-8 rounded-full bg-bgBase border border-borderHairline text-textPrimary flex items-center justify-center shrink-0">
          <svg viewBox="0 0 16 16" class="w-3.5 h-3.5 stroke-current block" fill="none" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
            <line x1="8" y1="3" x2="8" y2="13" />
            <line x1="3" y1="8" x2="13" y2="8" />
          </svg>
        </span>
      </button>
      <div class="faq-content">
        <div class="faq-inner">
          <p class="px-6 sm:px-7 pb-6 pl-14 sm:pl-16 text-sm sm:text-base text-textSecondary leading-relaxed">
            ${item.a}
          </p>
        </div>
      </div>
    </div>
  `).join('');

  const homeFaq = document.getElementById('faqAccordion');
  if (homeFaq) homeFaq.innerHTML = buildFaqHtml('bg-surface/80');

  const archiveFaq = document.getElementById('archiveFaqAccordion');
  if (archiveFaq) archiveFaq.innerHTML = buildFaqHtml('bg-[#111113] shadow-xl shadow-black/25');
}

function toggleFaqItem(btn) {
  const item = btn.closest('.faq-item');
  const container = btn.closest('#faqAccordion, #archiveFaqAccordion');
  if (!item || !container) return;
  const isOpen = item.classList.contains('open');
  container.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// =========================================================
// FULL ARCHIVE PAGE ('TODOS LOS PROYECTOS')
// =========================================================
function renderArchiveFilters() {
  const container = document.getElementById('archiveFilters');
  if (!container) return;

  const filters = currentLang === 'en'
    ? [
        { key: 'ALL', label: 'All' },
        { key: 'WEB', label: 'Web & Framer' },
        { key: 'BRANDING', label: 'Branding' },
        { key: 'ECOMMERCE', label: 'E-Commerce' }
      ]
    : [
        { key: 'ALL', label: 'Todos' },
        { key: 'WEB', label: 'Web & Framer' },
        { key: 'BRANDING', label: 'Branding' },
        { key: 'ECOMMERCE', label: 'E-Commerce' }
      ];

  container.innerHTML = filters.map(f => {
    const active = currentArchiveFilter === f.key;
    return `
      <button type="button" onclick="setArchiveFilter('${f.key}')"
        class="px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
          active
            ? 'bg-textPrimary text-bgBase border-textPrimary font-semibold'
            : 'bg-surface/80 text-textSecondary border-borderHairline hover:text-textPrimary hover:border-zinc-600'
        }">
        ${f.label}
      </button>
    `;
  }).join('');
}

function renderArchiveProjects() {
  const grid = document.getElementById('archiveProjectsGrid');
  if (!grid) return;

  const filtered = currentArchiveFilter === 'ALL'
    ? ALL_PROJECTS_ARCHIVE
    : ALL_PROJECTS_ARCHIVE.filter(p => p.filter === currentArchiveFilter);

  grid.innerHTML = filtered.map(p => {
    const title = currentLang === 'en' ? p.titleEn : p.titleEs;
    const desc = currentLang === 'en' ? p.descEn : p.descEs;
    const tag = currentLang === 'en' ? p.tagEn : p.tagEs;
    const viewLabel = currentLang === 'en' ? 'View case' : 'Ver caso';

    return `
      <article onclick="openCaseStudy(${p.id})" data-cursor-label="VER CASO ↗" data-cursor-label-en="VIEW CASE ↗"
        class="group bg-surface/90 border border-borderHairline hover:border-zinc-600 rounded-[24px] p-5 sm:p-6 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 shadow-xl shadow-black/40 cursor-pointer">
        <div>
          <!-- Visual Preview Window -->
          <div class="relative aspect-[16/10] rounded-2xl bg-gradient-to-br ${p.accent} border border-borderHairline overflow-hidden p-4 flex flex-col justify-between mb-6">
            <div class="flex items-center justify-between">
              <span class="font-mono text-[10px] text-zinc-400 bg-bgBase/80 border border-borderHairline px-2.5 py-1 rounded-full">${p.domain}</span>
              <span class="font-mono text-[10px] text-zinc-300">${p.year}</span>
            </div>
            <div class="my-auto">
              <span class="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block">${p.number}</span>
              <p class="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white mt-0.5 group-hover:translate-x-1 transition-transform">
                ${title}
              </p>
            </div>
            <div class="flex items-center justify-between text-[10px] font-mono text-zinc-400">
              <span>IGNAZIO® ARCHIVE</span>
              <span class="text-white">↗</span>
            </div>
          </div>

          <!-- Meta & Summary -->
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="font-mono text-[11px] text-textMuted uppercase tracking-wider">${tag}</span>
            <span class="font-mono text-xs text-textSecondary">${p.number}</span>
          </div>

          <h3 class="text-xl sm:text-2xl font-extrabold text-textPrimary tracking-tight mb-2.5">
            ${title}
          </h3>
          <p class="text-sm text-textSecondary leading-relaxed">
            ${desc}
          </p>
        </div>

        <div class="pt-4 border-t border-borderHairline flex items-center justify-between">
          <span class="font-mono text-xs text-textPrimary group-hover:underline">${viewLabel} →</span>
          <span class="w-8 h-8 rounded-full bg-bgBase border border-borderHairline group-hover:bg-textPrimary group-hover:text-bgBase flex items-center justify-center text-xs transition-colors">
            ↗
          </span>
        </div>
      </article>
    `;
  }).join('');
}

function setArchiveFilter(filterKey) {
  currentArchiveFilter = filterKey;
  renderArchiveFilters();
  renderArchiveProjects();
}

function safeUpdateHash(hashValue) {
  try {
    if (window.location.hash !== hashValue) {
      window.location.hash = hashValue;
    }
  } catch (err) {
    // Ignore hash restrictions in sandboxed environments
  }
}

function toggleHomeSections(showHome) {
  const homeSelectors = [
    '#top',
    '.marquee-ribbon',
    '#proyectos',
    '#servicios',
    '#statsBarSection',
    '#testimonios',
    '.crossed-ribbon-wrapper',
    '#sobre-mi',
    '#proceso',
    '#faq',
    'body > footer'
  ];

  homeSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if (showHome) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
  });

  const archivePage = document.getElementById('allProjectsPage');
  if (archivePage) {
    if (showHome) {
      archivePage.classList.add('hidden');
    } else {
      archivePage.classList.remove('hidden');
    }
  }
}

function openAllProjectsPage(event) {
  if (event) event.preventDefault();
  toggleHomeSections(false);
  renderArchiveFilters();
  renderArchiveProjects();
  initModerneoButtons();
  safeUpdateHash('#todos-los-proyectos');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  window.dispatchEvent(new Event('resize'));
}

function closeAllProjectsPage(targetHash = '#top') {
  toggleHomeSections(true);
  safeUpdateHash(targetHash);
  if (targetHash && targetHash !== '#top') {
    const targetEl = document.querySelector(targetHash);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================================
// LANGUAGE SWITCHER (ES / EN)
// =========================================================
function setLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'es';
  document.documentElement.lang = currentLang;

  const dict = I18N[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  const heroRich = document.getElementById('heroSubtitleRich');
  if (heroRich && dict['hero.subtitleRich']) {
    heroRich.innerHTML = dict['hero.subtitleRich'];
  }

  // Sync desktop & mobile language pill states
  const activeClasses = ['bg-textPrimary', 'text-bgBase'];
  const inactiveClasses = ['text-textMuted', 'hover:text-textPrimary'];

  [
    ['langBtnEs', 'es'],
    ['langBtnEn', 'en'],
    ['mobileLangBtnEs', 'es'],
    ['mobileLangBtnEn', 'en']
  ].forEach(([id, code]) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    if (currentLang === code) {
      btn.classList.add(...activeClasses);
      btn.classList.remove(...inactiveClasses);
    } else {
      btn.classList.remove(...activeClasses);
      btn.classList.add(...inactiveClasses);
    }
  });

  renderRibbons();
  renderServices();
  renderTestimonials();
  renderFaq();
  renderArchiveFilters();
  renderArchiveProjects();
  initModerneoButtons();
}

// =========================================================
// MOBILE MENU, MODALS & EMAIL COPY
// =========================================================
function toggleMobileMenu() {
  const panel = document.getElementById('mobileNavDropdown');
  const toggle = document.getElementById('mobileMenuToggle');
  const iconOpen = document.getElementById('mobileMenuIconOpen');
  const iconClose = document.getElementById('mobileMenuIconClose');
  if (!panel) return;

  const isHidden = panel.classList.contains('hidden');
  if (isHidden) {
    panel.classList.remove('hidden');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    if (iconOpen) iconOpen.classList.add('hidden');
    if (iconClose) iconClose.classList.remove('hidden');
  } else {
    closeMobileMenu();
  }
}

function closeMobileMenu() {
  const panel = document.getElementById('mobileNavDropdown');
  const toggle = document.getElementById('mobileMenuToggle');
  const iconOpen = document.getElementById('mobileMenuIconOpen');
  const iconClose = document.getElementById('mobileMenuIconClose');
  if (panel) panel.classList.add('hidden');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
  if (iconOpen) iconOpen.classList.remove('hidden');
  if (iconClose) iconClose.classList.add('hidden');
}

function openCaseStudy(index) {
  const project = ALL_PROJECTS_ARCHIVE.find(p => p.id === index) || ALL_PROJECTS_ARCHIVE[0];
  const modal = document.getElementById('caseModal');
  if (!modal || !project) return;

  const isEn = currentLang === 'en';
  document.getElementById('modalCaseMeta').textContent = `${project.number} / ${isEn ? 'CASE STUDY' : 'CASO DE ESTUDIO'} — ${project.year}`;
  document.getElementById('modalCaseTitle').textContent = isEn ? project.titleEn : project.titleEs;
  document.getElementById('modalCaseSubtitle').textContent = isEn ? project.descEn : project.descEs;
  document.getElementById('modalCaseChallenge').textContent = isEn ? project.challengeEn : project.challengeEs;
  document.getElementById('modalCaseSolution').textContent = isEn ? project.solutionEn : project.solutionEs;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeCaseStudy() {
  const modal = document.getElementById('caseModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function openBriefModal() {
  const modal = document.getElementById('briefModal');
  const form = document.getElementById('briefForm');
  const success = document.getElementById('briefSuccess');
  if (!modal) return;

  if (form) form.classList.remove('hidden');
  if (success) success.classList.add('hidden');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeBriefModal() {
  const modal = document.getElementById('briefModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function handleBriefSubmit(event) {
  event.preventDefault();
  const form = document.getElementById('briefForm');
  const success = document.getElementById('briefSuccess');
  if (form) form.classList.add('hidden');
  if (success) success.classList.remove('hidden');
}

function copyEmailAddress(btnId = 'copyEmailBtn', iconId = 'copyEmailIcon', labelId = 'copyEmailLabel') {
  const email = 'ignaciocreativestudio@gmail.com';
  const fallback = document.getElementById('clipboardFallback');
  if (fallback) {
    fallback.value = email;
    fallback.select();
    try {
      document.execCommand('copy');
    } catch (err) {
      // Ignore clipboard fallback errors
    }
  }

  const iconEl = document.getElementById(iconId);
  const labelEl = document.getElementById(labelId);
  if (iconEl) iconEl.textContent = '✓';
  if (labelEl) labelEl.textContent = currentLang === 'en' ? 'Email copied!' : '¡Email copiado!';

  setTimeout(() => {
    if (iconEl) iconEl.textContent = '⧉';
    if (labelEl) labelEl.textContent = email;
  }, 2200);
}

// =========================================================
// KINETIC MODERNEO BUTTONS (SAFE IDEMPOTENT SPLIT)
// =========================================================
function initModerneoButtons() {
  document.querySelectorAll('.moderneo-btn').forEach(btn => {
    const label = btn.querySelector('.moderneo-kinetic-label');
    if (!label) return;

    // Avoid double-wrapping already processed labels unless i18n replaced text
    if (label.querySelector('.moderneo-text-wrap')) return;

    const rawText = label.textContent.trim();
    const swipeMode = btn.getAttribute('data-swipe-from') || 'bottom';
    const duration = btn.getAttribute('data-duration') || '360';
    const stagger = parseInt(btn.getAttribute('data-stagger') || '22', 10);

    const wrap = document.createElement('span');
    wrap.className = 'moderneo-text-wrap';
    wrap.style.setProperty('--motion-duration', `${duration}ms`);

    [...rawText].forEach((char, i) => {
      const span = document.createElement('span');
      span.className = 'moderneo-char';
      const dir = swipeMode === 'alternate' ? (i % 2 === 0 ? 'bottom' : 'top') : swipeMode;
      span.setAttribute('data-from', dir);
      span.style.setProperty('--char-delay', `${i * stagger}ms`);
      span.textContent = char === ' ' ? '\u00A0' : char;

      const clone = document.createElement('span');
      clone.className = 'moderneo-char-clone';
      clone.setAttribute('aria-hidden', 'true');
      clone.textContent = char === ' ' ? '\u00A0' : char;

      span.appendChild(clone);
      wrap.appendChild(span);
    });

    label.textContent = '';
    label.appendChild(wrap);
  });
}

// =========================================================
// STICKY STACKING DEPTH EFFECT
// =========================================================
function updateStackDepthEffect() {
  const cards = document.querySelectorAll('.stack-card');
  cards.forEach((card, idx) => {
    const rect = card.getBoundingClientRect();
    const nextCard = cards[idx + 1];
    if (!nextCard) {
      card.style.transform = 'scale(1)';
      card.style.filter = 'brightness(1)';
      return;
    }
    const nextRect = nextCard.getBoundingClientRect();
    const overlap = Math.max(0, Math.min(1, (rect.bottom - nextRect.top) / 260));
    const scale = 1 - overlap * 0.035;
    const brightness = 1 - overlap * 0.14;
    card.style.transform = `scale(${scale.toFixed(4)})`;
    card.style.filter = `brightness(${brightness.toFixed(3)})`;
  });
}

// =========================================================
// INTERACTIVE HERO ARCHITECTURAL GRID CANVAS
// =========================================================
function initInteractiveHeroGrid(canvasId, sectionSelector) {
  const canvas = document.getElementById(canvasId);
  const section = canvas ? canvas.closest(sectionSelector) : null;
  if (!canvas || !section) return;

  const ctx = canvas.getContext('2d');
  const cellSize = 64;
  const mouse = { x: -9999, y: -9999, active: false };

  function resize() {
    const rect = section.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  section.addEventListener('mousemove', (e) => {
    const rect = section.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.active = true;
  });

  section.addEventListener('mouseleave', () => {
    mouse.active = false;
  });

  window.addEventListener('resize', resize);
  resize();

  function render() {
    const rect = section.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);

    if (mouse.active && rect.width > 0 && rect.height > 0) {
      const radius = 210;
      const startCol = Math.max(0, Math.floor((mouse.x - radius) / cellSize));
      const endCol = Math.ceil((mouse.x + radius) / cellSize);
      const startRow = Math.max(0, Math.floor((mouse.y - radius) / cellSize));
      const endRow = Math.ceil((mouse.y + radius) / cellSize);

      for (let c = startCol; c <= endCol; c++) {
        for (let r = startRow; r <= endRow; r++) {
          const cx = c * cellSize + cellSize * 0.5;
          const cy = r * cellSize + cellSize * 0.5;
          const dist = Math.hypot(cx - mouse.x, cy - mouse.y);
          if (dist < radius) {
            const intensity = Math.pow(1 - dist / radius, 2);
            ctx.fillStyle = `rgba(255, 46, 46, ${(intensity * 0.14).toFixed(4)})`;
            ctx.fillRect(c * cellSize + 1, r * cellSize + 1, cellSize - 2, cellSize - 2);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(intensity * 0.18).toFixed(4)})`;
            ctx.lineWidth = 1;
            ctx.strokeRect(c * cellSize + 0.5, r * cellSize + 0.5, cellSize - 1, cellSize - 1);
          }
        }
      }
    }
    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

// =========================================================
// STATS BAR ANIMATION (SCROLL TRIGGER + HOVER/CLICK REPLAY)
// =========================================================
function animateStatCell(cell) {
  if (!cell || cell.dataset.animating === '1') return;
  cell.dataset.animating = '1';

  const primary = cell.querySelector('.stat-counter');
  const secondary = cell.querySelector('.stat-counter-secondary');
  const duration = 950;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);

    if (primary) {
      if (primary.dataset.target) {
        const target = parseInt(primary.dataset.target, 10);
        primary.textContent = Math.round(target * eased);
      } else if (primary.dataset.rangeFrom && primary.dataset.rangeTo) {
        const fromTarget = parseInt(primary.dataset.rangeFrom, 10);
        const toTarget = parseInt(primary.dataset.rangeTo, 10);
        primary.textContent = `${Math.round(fromTarget * eased)}–${Math.round(toTarget * eased)}`;
      } else if (primary.dataset.pairLeft && primary.dataset.pairRight) {
        const leftTarget = parseInt(primary.dataset.pairLeft, 10);
        const rightTarget = parseInt(primary.dataset.pairRight, 10);
        primary.textContent = Math.round(leftTarget * eased);
        if (secondary) secondary.textContent = Math.round(rightTarget * eased);
      }
    }

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      cell.dataset.animating = '0';
    }
  }

  requestAnimationFrame(tick);
}

function replaySingleStat(cell) {
  animateStatCell(cell);
}

function initStatsBarInteraction() {
  const section = document.getElementById('statsBarSection');
  if (!section) return;

  const cells = section.querySelectorAll('.stat-pill-cell');
  cells.forEach(cell => {
    cell.addEventListener('mouseenter', () => animateStatCell(cell));
  });

  let playedOnScroll = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !playedOnScroll) {
        playedOnScroll = true;
        cells.forEach((cell, idx) => {
          setTimeout(() => animateStatCell(cell), idx * 120);
        });
      }
    });
  }, { threshold: 0.35 });

  observer.observe(section);
}

// =========================================================
// CONTEXTUAL CURSOR & FLUID TRAIL SIMULATION
// =========================================================
function initFluidCursor() {
  const canvas = document.getElementById('fluidCursorCanvas');
  if (!canvas) return;

  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  if (isTouch) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const pointer = { x: width / 2, y: height / 2, active: false };
  const follower = { x: width / 2, y: height / 2 };
  const trail = [];
  let cursorLabel = '';
  let isHoverInteractive = false;

  window.addEventListener('mousemove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;

    trail.push({ x: e.clientX, y: e.clientY, alpha: 0.45, radius: 14 });
    if (trail.length > 18) trail.shift();

    const labeledEl = e.target.closest('[data-cursor-label]');
    if (labeledEl) {
      cursorLabel = currentLang === 'en'
        ? (labeledEl.getAttribute('data-cursor-label-en') || labeledEl.getAttribute('data-cursor-label'))
        : labeledEl.getAttribute('data-cursor-label');
    } else {
      cursorLabel = '';
    }

    isHoverInteractive = Boolean(e.target.closest('a, button, [role="button"], input, textarea, label'));
  });

  window.addEventListener('mouseleave', () => {
    pointer.active = false;
  });

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Soft fluid trail
    for (let i = 0; i < trail.length; i++) {
      const pt = trail[i];
      pt.alpha *= 0.9;
      pt.radius *= 0.96;
      if (pt.alpha > 0.01) {
        const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.radius);
        grad.addColorStop(0, `rgba(255, 46, 46, ${pt.alpha * 0.35})`);
        grad.addColorStop(1, 'rgba(255, 46, 46, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (pointer.active) {
      follower.x += (pointer.x - follower.x) * 0.2;
      follower.y += (pointer.y - follower.y) * 0.2;

      if (cursorLabel) {
        // Contextual pill badge
        ctx.font = '600 10px "JetBrains Mono", monospace';
        const textWidth = ctx.measureText(cursorLabel).width;
        const pillW = textWidth + 24;
        const pillH = 28;
        const px = follower.x - pillW / 2;
        const py = follower.y - pillH / 2 - 22;

        ctx.fillStyle = 'rgba(17, 17, 19, 0.92)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(px, py, pillW, pillH, 999);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#F4F4F5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cursorLabel, follower.x, py + pillH / 2);
      } else {
        // Magnetic ring
        const ringRadius = isHoverInteractive ? 18 : 10;
        ctx.strokeStyle = isHoverInteractive ? 'rgba(255, 46, 46, 0.85)' : 'rgba(244, 244, 245, 0.45)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(follower.x, follower.y, ringRadius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

// =========================================================
// CTA INTERACTIVE DISTORTED NODE GRID CANVAS
// =========================================================
function initCtaNodeGrid(cardId, canvasId) {
  const card = document.getElementById(cardId);
  const canvas = document.getElementById(canvasId);
  if (!card || !canvas) return;

  const ctx = canvas.getContext('2d');
  const spacing = 34;
  const mouse = { x: -9999, y: -9999, active: false };
  let time = 0;

  function resize() {
    const w = card.clientWidth;
    const h = card.clientHeight;
    if (w <= 0 || h <= 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.active = true;
  });

  card.addEventListener('mouseleave', () => {
    mouse.active = false;
  });

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => resize());
    ro.observe(card);
  }
  window.addEventListener('resize', resize);
  resize();

  function render() {
    const w = card.clientWidth;
    const h = card.clientHeight;
    if (w === 0 || h === 0) {
      requestAnimationFrame(render);
      return;
    }

    ctx.clearRect(0, 0, w, h);
    time += 0.022;

    // Extend grid 1 cell beyond edges so wave/cursor displacement never leaves an empty gap or seam
    const cols = Math.ceil(w / spacing) + 3;
    const rows = Math.ceil(h / spacing) + 3;
    const offsetX = ((w - (cols - 3) * spacing) * 0.5) - spacing;
    const offsetY = ((h - (rows - 3) * spacing) * 0.5) - spacing;
    const points = [];

    for (let r = 0; r < rows; r++) {
      const rowPts = [];
      for (let c = 0; c < cols; c++) {
        const baseX = offsetX + c * spacing;
        const baseY = offsetY + r * spacing;

        let dx = Math.sin(time + r * 0.45 + c * 0.3) * 2.2;
        let dy = Math.cos(time + c * 0.45 + r * 0.3) * 2.2;
        let boost = 0;

        if (mouse.active) {
          const distX = baseX - mouse.x;
          const distY = baseY - mouse.y;
          const dist = Math.hypot(distX, distY);
          const maxDist = 185;
          if (dist < maxDist && dist > 0.001) {
            const force = Math.pow(1 - dist / maxDist, 2);
            dx += (distX / dist) * force * 26;
            dy += (distY / dist) * force * 26;
            boost = force;
          }
        }

        rowPts.push({ x: baseX + dx, y: baseY + dy, boost });
      }
      points.push(rowPts);
    }

    // Draw connecting grid hairlines
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const p = points[r][c];
        if (c + 1 < cols) {
          const right = points[r][c + 1];
          const maxBoost = Math.max(p.boost, right.boost);
          const alpha = 0.075 + maxBoost * 0.28;
          ctx.strokeStyle = maxBoost > 0.15
            ? `rgba(255, 46, 46, ${alpha.toFixed(3)})`
            : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(right.x, right.y);
          ctx.stroke();
        }
        if (r + 1 < rows) {
          const down = points[r + 1][c];
          const maxBoost = Math.max(p.boost, down.boost);
          const alpha = 0.075 + maxBoost * 0.28;
          ctx.strokeStyle = maxBoost > 0.15
            ? `rgba(255, 46, 46, ${alpha.toFixed(3)})`
            : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(down.x, down.y);
          ctx.stroke();
        }
      }
    }

    // Draw intersection nodes
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const p = points[r][c];
        const radius = 1.3 + p.boost * 2.5;
        ctx.fillStyle = p.boost > 0.18
          ? `rgba(255, 46, 46, ${(0.38 + p.boost * 0.62).toFixed(3)})`
          : `rgba(244, 244, 245, ${(0.2 + p.boost * 0.5).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

// =========================================================
// GLOBAL EXPORTS & APPLICATION BOOTSTRAP
// =========================================================
window.setLanguage = setLanguage;
window.toggleMobileMenu = toggleMobileMenu;
window.closeMobileMenu = closeMobileMenu;
window.openCaseStudy = openCaseStudy;
window.closeCaseStudy = closeCaseStudy;
window.openBriefModal = openBriefModal;
window.closeBriefModal = closeBriefModal;
window.handleBriefSubmit = handleBriefSubmit;
window.copyEmailAddress = copyEmailAddress;
window.toggleFaqItem = toggleFaqItem;
window.openAllProjectsPage = openAllProjectsPage;
window.closeAllProjectsPage = closeAllProjectsPage;
window.setArchiveFilter = setArchiveFilter;
window.replaySingleStat = replaySingleStat;

function bootstrapApp() {
  setLanguage('es');
  initInteractiveHeroGrid('heroGridCanvas', '#top');
  initInteractiveHeroGrid('archiveHeroGridCanvas', '#archiveHeroTopSection');
  initStatsBarInteraction();
  initFluidCursor();
  initCtaNodeGrid('finalCtaCard', 'ctaGridCanvas');
  initCtaNodeGrid('archiveCtaCard', 'archiveCtaGridCanvas');

  window.addEventListener('scroll', updateStackDepthEffect, { passive: true });
  updateStackDepthEffect();

  // Close modals on backdrop click or Escape key
  ['caseModal', 'briefModal'].forEach(id => {
    const modal = document.getElementById(id);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.add('hidden');
          modal.classList.remove('flex');
        }
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCaseStudy();
      closeBriefModal();
      closeMobileMenu();
    }
  });

  // Handle hash routing for #todos-los-proyectos
  function syncHashRoute() {
    if (window.location.hash === '#todos-los-proyectos') {
      openAllProjectsPage();
    } else {
      const archivePage = document.getElementById('allProjectsPage');
      if (archivePage && !archivePage.classList.contains('hidden')) {
        toggleHomeSections(true);
      }
    }
  }

  window.addEventListener('hashchange', syncHashRoute);
  if (window.location.hash === '#todos-los-proyectos') {
    openAllProjectsPage();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapApp);
} else {
  bootstrapApp();
}
