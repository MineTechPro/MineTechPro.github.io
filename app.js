/**
 * ============================================================================
 * MINETECH PRO — INTERACTIVE CONTROLLER
 * Handles Pure Panorama Cover Mode, International Architectural Overlay Menu,
 * Trilingual (FA / EN / AR) Rendering, Extraction Explorer, Gallery & Lightbox.
 * ============================================================================
 */
(function () {
  "use strict";

  const CFG = window.MINETECH_CONFIG;
  const I18N = window.MINETECH_I18N;

  let currentLang = "fa";
  let activeExtractionIdx = 0;
  let activeExtractionSubView = 0;
  let activeWarehouseGateIdx = 0;
  let activeWarehouseEngineIdx = 0;
  let activeGalleryFilter = "all";
  let activeVideoFilter = "all";
  let activeHoveredChapter = 0;

  // Lightbox state
  let lightboxItems = [];
  let lightboxIndex = 0;
  let lbZoom = 1;
  const LB_ZOOM_STEPS = [1, 1.45, 2.0, 2.5, 3.0];
  let lbIsDragging = false;
  let lbMovedDuringDrag = false;
  let lbDragStartX = 0;
  let lbDragStartY = 0;
  let lbScrollStartX = 0;
  let lbScrollStartY = 0;

  // DOM Elements
  const body = document.body;
  const topBar = document.getElementById("top-bar");
  const siteContent = document.getElementById("site-content");
  const archMenu = document.getElementById("arch-menu");
  const menuOpenBtn = document.getElementById("menu-open-btn");
  const menuCloseBtn = document.getElementById("menu-close-btn");
  const coverEnterBtn = document.getElementById("cover-enter-btn");
  const returnPanoramaBtn = document.getElementById("return-panorama-btn");
  const brandHomeBtn = document.getElementById("brand-home-btn");
  const menuViewAllBtn = document.getElementById("menu-view-all-btn");
  const menuReturnCoverBtn = document.getElementById("menu-return-cover-btn");
  const footerPanoramaBtn = document.getElementById("footer-panorama-btn");

  const chapterListEl = document.getElementById("arch-chapter-list");
  const previewNumEl = document.getElementById("arch-preview-num");
  const previewImgEl = document.getElementById("arch-preview-img");
  const previewTitleEl = document.getElementById("arch-preview-title");
  const previewSubEl = document.getElementById("arch-preview-sub");

  // Extraction Explorer DOM
  const extTabsEl = document.getElementById("extraction-tabs");
  const extCodeEl = document.getElementById("ext-stage-code");
  const extImgEl = document.getElementById("ext-stage-img");
  const extScreenSwitchEl = document.getElementById("ext-screen-switch");
  const extHeadlineEl = document.getElementById("ext-stage-headline");
  const extDescEl = document.getElementById("ext-stage-desc");
  const extSpecsEl = document.getElementById("ext-stage-specs");
  const extZoomBtn = document.getElementById("ext-zoom-btn");

  // Lightbox DOM
  const lightboxEl = document.getElementById("lightbox");
  const lbBackdrop = document.getElementById("lightbox-backdrop");
  const lbCloseBtn = document.getElementById("lb-close");
  const lbPrevBtn = document.getElementById("lb-prev");
  const lbNextBtn = document.getElementById("lb-next");
  const lbStage = document.getElementById("lb-stage");
  const lbImg = document.getElementById("lb-img");
  const lbCode = document.getElementById("lb-code");
  const lbCounter = document.getElementById("lb-counter");
  const lbTitle = document.getElementById("lb-title");
  const lbDesc = document.getElementById("lb-desc");
  const lbZoomInBtn = document.getElementById("lb-zoom-in");
  const lbZoomOutBtn = document.getElementById("lb-zoom-out");
  const lbZoomResetBtn = document.getElementById("lb-zoom-reset");
  const lbZoomLevelEl = document.getElementById("lb-zoom-level");
  const lbOpenRawLink = document.getElementById("lb-open-raw");

  /* --------------------------------------------------------------------------
     HELPERS
     -------------------------------------------------------------------------- */
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : ""), obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function syncHeaderHeight() {
    if (!topBar) return;
    const h = Math.ceil(topBar.getBoundingClientRect().height);
    if (h > 0) {
      document.documentElement.style.setProperty("--header-h", h + "px");
    }
  }

  function dict() {
    return I18N[currentLang] || I18N.fa;
  }

  function trackEvent(path, title) {
    try {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path, title, event: true });
      }
    } catch (_) {}
  }

  /* --------------------------------------------------------------------------
     COVER MODE & ARCHITECTURAL OVERLAY MENU
     -------------------------------------------------------------------------- */
  function openMenu() {
    if (window.MINETECH_CINEMA && body.classList.contains("cover-locked")) {
      window.MINETECH_CINEMA.setDive(true);
    }
    archMenu.classList.add("is-open");
    archMenu.setAttribute("aria-hidden", "false");
    menuOpenBtn.setAttribute("aria-expanded", "true");
    body.classList.add("menu-open");
    updateMenuPreview(activeHoveredChapter);
  }

  function closeMenu() {
    if (window.MINETECH_CINEMA && body.classList.contains("cover-locked")) {
      window.MINETECH_CINEMA.setDive(false);
    }
    archMenu.classList.remove("is-open");
    archMenu.setAttribute("aria-hidden", "true");
    menuOpenBtn.setAttribute("aria-expanded", "false");
    body.classList.remove("menu-open");
  }

  function unlockSite(targetSectionId) {
    const wasLocked = body.classList.contains("cover-locked");
    body.classList.remove("cover-locked");
    if (window.MINETECH_CINEMA) window.MINETECH_CINEMA.pause();
    siteContent.setAttribute("aria-hidden", "false");
    closeMenu();

    requestAnimationFrame(() => {
      if (targetSectionId) {
        const el = document.getElementById(targetSectionId);
        if (el) {
          el.scrollIntoView({ behavior: wasLocked ? "auto" : "smooth", block: "start" });
          history.replaceState(null, "", "#" + targetSectionId);
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "auto" });
    });
  }

  function lockToPanorama() {
    closeMenu();
    window.scrollTo({ top: 0, behavior: "auto" });
    body.classList.add("cover-locked");
    siteContent.setAttribute("aria-hidden", "true");
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    if (window.MINETECH_CINEMA) {
      window.MINETECH_CINEMA.replayIntro();
    }
  }

  /* --------------------------------------------------------------------------
     RENDER ARCHITECTURAL MENU CHAPTERS & CONTEXTUAL PREVIEW
     -------------------------------------------------------------------------- */
  function renderMenuChapters() {
    const chapters = dict().nav.chapters;
    chapterListEl.innerHTML = chapters
      .map(
        (ch, idx) => `
      <li class="arch-chapter-item">
        <button type="button" class="arch-chapter-btn ${idx === activeHoveredChapter ? "is-hovered" : ""}" data-chapter-idx="${idx}" data-target="${ch.id}">
          <span class="arch-num" dir="ltr">${escapeHtml(ch.num)}</span>
          <span class="arch-chapter-copy">
            <span class="arch-chapter-title">${escapeHtml(ch.title)}</span>
            <span class="arch-chapter-sub">${escapeHtml(ch.subtitle)}</span>
          </span>
          <svg class="arch-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </button>
      </li>
    `
      )
      .join("");

    chapterListEl.querySelectorAll(".arch-chapter-btn").forEach((btn) => {
      const idx = Number(btn.dataset.chapterIdx);
      btn.addEventListener("mouseenter", () => updateMenuPreview(idx));
      btn.addEventListener("focus", () => updateMenuPreview(idx));
      btn.addEventListener("click", () => {
        const target = btn.dataset.target;
        trackEvent(`view/section-${target}`, `Opened Section (${target})`);
        unlockSite(target);
      });
    });

    updateMenuPreview(activeHoveredChapter);
  }

  function updateMenuPreview(idx) {
    const chapters = dict().nav.chapters;
    const ch = chapters[idx] || chapters[0];
    if (!ch) return;
    activeHoveredChapter = idx;

    chapterListEl.querySelectorAll(".arch-chapter-btn").forEach((btn, i) => {
      btn.classList.toggle("is-hovered", i === idx);
    });

    previewNumEl.textContent = ch.num;
    previewTitleEl.textContent = ch.title;
    previewSubEl.textContent = ch.subtitle;
    if (previewImgEl.getAttribute("src") !== ch.image) {
      previewImgEl.style.opacity = "0.25";
      previewImgEl.src = ch.image;
      previewImgEl.onload = () => {
        previewImgEl.style.opacity = "1";
      };
    }
  }

  /* --------------------------------------------------------------------------
     RENDER SECTIONS
     -------------------------------------------------------------------------- */
  function renderHeritage() {
    const h = dict().heritage;
    const statsEl = document.getElementById("heritage-stats");
    statsEl.innerHTML = h.stats
      .map(
        (s) => `
      <div class="spec-cell">
        <div class="spec-val-row">
          <span class="spec-val" dir="ltr">${escapeHtml(s.value)}</span>
          <span class="spec-unit">${escapeHtml(s.unit)}</span>
        </div>
        <div class="spec-label">${escapeHtml(s.label)}</div>
      </div>
    `
      )
      .join("");

    const pillarsEl = document.getElementById("heritage-pillars");
    pillarsEl.innerHTML = h.pillars
      .map(
        (p) => `
      <div class="pillar-row">
        <div class="pillar-row-head">
          <span class="mono-tag" dir="ltr">${escapeHtml(p.code)}</span>
          <h4>${escapeHtml(p.title)}</h4>
        </div>
        <p>${escapeHtml(p.desc)}</p>
      </div>
    `
      )
      .join("");
  }

  function renderExtractionTabs() {
    const tabs = dict().extraction.tabs;
    extTabsEl.innerHTML = tabs
      .map(
        (t, idx) => `
      <button type="button" role="tab" aria-selected="${idx === activeExtractionIdx}" class="module-tab-btn ${idx === activeExtractionIdx ? "is-active" : ""}" data-tab-idx="${idx}">
        <span class="tab-code" dir="ltr">${escapeHtml(t.code)}</span>
        <span class="tab-name">${escapeHtml(t.name)}</span>
      </button>
    `
      )
      .join("");

    extTabsEl.querySelectorAll(".module-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeExtractionIdx = Number(btn.dataset.tabIdx);
        activeExtractionSubView = 0;
        const tab = dict().extraction.tabs[activeExtractionIdx];
        if (tab) trackEvent(`tab/${tab.id}`, `Extraction Tab (${tab.code})`);
        renderExtractionTabs();
        renderExtractionStage();
      });
    });

    renderExtractionStage();
  }

  function getTabImages(tab) {
    if (!tab) return [];
    if (Array.isArray(tab.images) && tab.images.length > 0) return tab.images;
    return tab.secondaryImage ? [tab.image, tab.secondaryImage] : [tab.image];
  }

  function renderExtractionStage() {
    const tabs = dict().extraction.tabs;
    const tab = tabs[activeExtractionIdx] || tabs[0];
    if (!tab) return;

    const images = getTabImages(tab);
    if (activeExtractionSubView >= images.length) activeExtractionSubView = 0;
    const currentSrc = images[activeExtractionSubView] || images[0];

    extCodeEl.textContent = tab.code;
    extImgEl.src = currentSrc;
    extImgEl.alt = tab.headline;
    extHeadlineEl.textContent = tab.headline;
    extDescEl.textContent = tab.desc;
    extSpecsEl.innerHTML = tab.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join("");

    if (images.length > 1) {
      extScreenSwitchEl.hidden = false;
      extScreenSwitchEl.innerHTML = images
        .map(
          (_, idx) => `
        <button type="button" class="sub-screen-btn ${idx === activeExtractionSubView ? "is-active" : ""}" data-idx="${idx}" dir="ltr">VIEW 0${idx + 1}</button>
      `
        )
        .join("");
      extScreenSwitchEl.querySelectorAll(".sub-screen-btn").forEach((b) => {
        b.addEventListener("click", () => {
          activeExtractionSubView = Number(b.dataset.idx);
          renderExtractionStage();
        });
      });
    } else {
      extScreenSwitchEl.hidden = true;
      extScreenSwitchEl.innerHTML = "";
    }
  }

  function renderPlant() {
    const p = dict().plant;
    document.getElementById("plant-twin-metrics").innerHTML = p.featuredTwinMetrics
      .map(
        (m) => `
      <div class="plant-metric-cell">
        <span class="plant-metric-k" dir="ltr">${escapeHtml(m.k)}</span>
        <span class="plant-metric-v">${escapeHtml(m.v)}</span>
      </div>
    `
      )
      .join("");

    document.getElementById("plant-cards-grid").innerHTML = p.cards
      .map(
        (c) => `
      <article class="plant-card">
        <div class="plant-card-meta">
          <span class="mono-tag mono-teal" dir="ltr">${escapeHtml(c.code)}</span>
          <span class="plant-card-std" dir="ltr">${escapeHtml(c.standard)}</span>
        </div>
        <h3>${escapeHtml(c.title)}</h3>
        <p>${escapeHtml(c.desc)}</p>
      </article>
    `
      )
      .join("");
  }

  function renderWarehouse() {
    const wh = dict().warehouse;
    if (!wh) return;

    const metricsEl = document.getElementById("wh-hero-metrics");
    if (metricsEl && wh.heroMetrics) {
      metricsEl.innerHTML = wh.heroMetrics
        .map(
          (m) => `
        <div class="wh-metric-cell">
          <span class="wh-metric-code" dir="ltr">${escapeHtml(m.code)}</span>
          <span class="wh-metric-title">${escapeHtml(m.title)}</span>
          <span class="wh-metric-desc">${escapeHtml(m.desc)}</span>
        </div>
      `
        )
        .join("");
    }

    const rolesEl = document.getElementById("wh-governance-roles");
    if (rolesEl && wh.governanceRoles) {
      rolesEl.innerHTML = wh.governanceRoles
        .map(
          (r) => `
        <div class="wh-role-row">
          <div class="wh-role-top">
            <strong>${escapeHtml(r.title)}</strong>
            <span class="mono-tag ${r.tone === "cyan" ? "mono-cyan" : ""}" dir="ltr">${escapeHtml(r.badge)}</span>
          </div>
          <p>${escapeHtml(r.desc)}</p>
        </div>
      `
        )
        .join("");
    }

    const heroImg = document.getElementById("wh-hero-img");
    if (heroImg) {
      heroImg.alt = wh.heading;
      heroImg.dataset.zoomTitle = wh.heading;
      heroImg.dataset.zoomDesc = wh.heroCaption;
    }

    renderWarehouseGates();
    renderWarehouseUnique();

    const verdictsEl = document.getElementById("wh-verdicts-row");
    if (verdictsEl && wh.verdicts) {
      verdictsEl.innerHTML = wh.verdicts
        .map(
          (v) => `
        <div class="wh-verdict-cell wh-verdict-${escapeHtml(v.tone)}">
          <span class="mono-tag ${v.tone === "pass" ? "wh-tag-emerald" : v.tone === "reject" ? "wh-tag-danger" : ""}" dir="ltr">${escapeHtml(v.code)}</span>
          <strong>${escapeHtml(v.title)}</strong>
          <span class="wh-v-desc">${escapeHtml(v.desc)}</span>
        </div>
      `
        )
        .join("");
    }

    const modsEl = document.getElementById("wh-modules-grid");
    if (modsEl && wh.modules) {
      modsEl.innerHTML = wh.modules
        .map(
          (m) => `
        <article class="wh-mod-tile">
          <div class="wh-mod-tile-head">
            <span class="wh-mod-num" dir="ltr">${escapeHtml(m.num)}</span>
            <span class="wh-mod-code" dir="ltr">${escapeHtml(m.code)}</span>
          </div>
          <h4>${escapeHtml(m.title)}</h4>
          <p>${escapeHtml(m.desc)}</p>
        </article>
      `
        )
        .join("");
    }

    const contrastEl = document.getElementById("wh-contrast-grid");
    if (contrastEl && wh.contrastItems) {
      contrastEl.innerHTML = wh.contrastItems
        .map(
          (c) => `
        <div class="wh-contrast-card">
          <h4>${escapeHtml(c.title)}</h4>
          <div class="wh-contrast-old">${escapeHtml(c.oldWay)}</div>
          <div class="wh-contrast-new">${escapeHtml(c.newWay)}</div>
        </div>
      `
        )
        .join("");
    }
  }

  function renderWarehouseGates() {
    const wh = dict().warehouse;
    if (!wh || !wh.gates) return;
    const trackEl = document.getElementById("wh-gates-track");
    const inspEl = document.getElementById("wh-gate-inspector");
    if (!trackEl || !inspEl) return;

    if (activeWarehouseGateIdx >= wh.gates.length) activeWarehouseGateIdx = 0;

    trackEl.innerHTML = wh.gates
      .map(
        (g, idx) => `
      <button type="button" role="tab" aria-selected="${idx === activeWarehouseGateIdx}" class="wh-gate-btn ${idx === activeWarehouseGateIdx ? "is-active" : ""}" data-gate-idx="${idx}">
        <div class="wh-gate-num-row">
          <span class="wh-gate-num" dir="ltr">${escapeHtml(g.num)}</span>
          <span class="wh-gate-risk" dir="ltr">${escapeHtml(g.risk)}</span>
        </div>
        <span class="wh-gate-title">${escapeHtml(g.title)}</span>
        <span class="wh-gate-brief">${escapeHtml(g.brief)}</span>
      </button>
    `
      )
      .join("");

    trackEl.querySelectorAll(".wh-gate-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeWarehouseGateIdx = Number(btn.dataset.gateIdx);
        const g = wh.gates[activeWarehouseGateIdx];
        if (g) trackEvent(`warehouse/gate-${activeWarehouseGateIdx + 1}`, `Warehouse Gate (${g.num})`);
        renderWarehouseGates();
      });
    });

    const cur = wh.gates[activeWarehouseGateIdx] || wh.gates[0];
    inspEl.innerHTML = `
      <div class="wh-gate-insp-main">
        <span class="mono-tag mono-cyan" dir="ltr">${escapeHtml(cur.num)} · ${escapeHtml(cur.code)}</span>
        <h4>${escapeHtml(cur.detailTitle)}</h4>
        <p>${escapeHtml(cur.detailDesc)}</p>
      </div>
      <div class="wh-gate-insp-rule">
        <span class="wh-gate-rule-k">${escapeHtml(cur.ruleLabel)}</span>
        <span class="wh-gate-rule-v">${escapeHtml(cur.ruleValue)}</span>
      </div>
    `;
  }

  function renderWarehouseUnique() {
    const wh = dict().warehouse;
    if (!wh || !wh.uniqueEngines) return;
    const tabsEl = document.getElementById("wh-unique-tabs");
    const stageEl = document.getElementById("wh-unique-stage");
    if (!tabsEl || !stageEl) return;

    if (activeWarehouseEngineIdx >= wh.uniqueEngines.length) activeWarehouseEngineIdx = 0;

    tabsEl.innerHTML = wh.uniqueEngines
      .map(
        (e, idx) => `
      <button type="button" role="tab" aria-selected="${idx === activeWarehouseEngineIdx}" class="wh-unique-tab ${idx === activeWarehouseEngineIdx ? "is-active" : ""}" data-eng-idx="${idx}">
        <span class="wh-unique-tab-code" dir="ltr">${escapeHtml(e.code)}</span>
        <span class="wh-unique-tab-name">${escapeHtml(e.tabName)}</span>
      </button>
    `
      )
      .join("");

    tabsEl.querySelectorAll(".wh-unique-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeWarehouseEngineIdx = Number(btn.dataset.engIdx);
        const eng = wh.uniqueEngines[activeWarehouseEngineIdx];
        if (eng) trackEvent(`warehouse/engine-${eng.id}`, `Warehouse Engine (${eng.code})`);
        renderWarehouseUnique();
      });
    });

    const cur = wh.uniqueEngines[activeWarehouseEngineIdx] || wh.uniqueEngines[0];
    stageEl.innerHTML = `
      <div class="wh-stage-left">
        <div class="wh-stage-badges">
          <span class="mono-tag mono-cyan" dir="ltr">${escapeHtml(cur.code)}</span>
          <span class="wh-stage-tier" dir="ltr">${escapeHtml(cur.tier)}</span>
        </div>
        <h4>${escapeHtml(cur.headline)}</h4>
        <p class="body-copy">${escapeHtml(cur.desc)}</p>
        <ul class="tech-spec-list">
          ${cur.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
        </ul>
      </div>
      <div class="wh-stage-right">
        <span class="wh-proof-heading">${escapeHtml(cur.proofHeading)}</span>
        <div class="wh-proof-grid">
          ${cur.proofCards
            .map(
              (c) => `
            <div class="wh-proof-card ${c.tone ? "is-" + escapeHtml(c.tone) : ""}">
              <div class="wh-proof-card-top">
                <strong>${escapeHtml(c.title)}</strong>
                <span class="wh-proof-tag" dir="ltr">${escapeHtml(c.tag)}</span>
              </div>
              <p>${escapeHtml(c.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>
        ${
          cur.formulaLabel
            ? `<div class="wh-formula-box"><strong>${escapeHtml(cur.formulaLabel)}</strong>${escapeHtml(cur.formulaText)}</div>`
            : ""
        }
      </div>
    `;
  }

  function renderMobile() {
    const mob = dict().mobile;
    const pillsEl = document.getElementById("mobile-paperless-pills");
    if (pillsEl && mob.paperlessHighlights) {
      pillsEl.innerHTML = mob.paperlessHighlights
        .map(
          (p) => `
        <div class="paperless-pill">
          <span class="paperless-pill-num" dir="ltr">${escapeHtml(p.num)}</span>
          <h4>${escapeHtml(p.title)}</h4>
          <p>${escapeHtml(p.desc)}</p>
        </div>
      `
        )
        .join("");
    }

    const screens = mob.screens;
    const gridEl = document.getElementById("mobile-grid");
    gridEl.innerHTML = screens
      .map(
        (s, idx) => `
      <article class="mobile-card ${s.accent ? "mobile-accent-" + escapeHtml(s.accent) : ""}">
        <div class="mobile-card-top">
          <span class="mobile-app-code" dir="ltr">${escapeHtml(s.appCode || "APP 0" + (idx + 1))}</span>
          <span class="mobile-tag">${escapeHtml(s.tag)}</span>
        </div>
        <div class="mobile-bezel" data-mob-idx="${idx}" role="button" tabindex="0" aria-label="${escapeHtml(s.title)}">
          <img
            src="${escapeHtml(s.image)}"
            alt="${escapeHtml(s.title)}"
            loading="lazy"
          >
        </div>
        <div class="mobile-card-body">
          <h3>${escapeHtml(s.title)}</h3>
          ${s.summary ? `<p class="mobile-summary">${escapeHtml(s.summary)}</p>` : ""}
          <ul class="mobile-points">
            ${s.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
          </ul>
        </div>
      </article>
    `
      )
      .join("");

    const lbMapped = screens.map((s, idx) => ({
      src: s.image,
      code: s.appCode || "MOBILE-0" + (idx + 1),
      title: `${s.tag} — ${s.title}`,
      desc: (s.summary ? s.summary + " • " : "") + s.points.join(" • ")
    }));

    gridEl.querySelectorAll(".mobile-bezel").forEach((bezel) => {
      const openMobileSlide = () => {
        const idx = Number(bezel.dataset.mobIdx) || 0;
        openLightbox(lbMapped, idx);
      };
      bezel.addEventListener("click", openMobileSlide);
      bezel.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openMobileSlide();
        }
      });
    });
  }

  function renderEconomics() {
    const ec = dict().economics;
    if (!ec) return;

    const roiHead = document.getElementById("econ-roi-head");
    const roiBody = document.getElementById("econ-roi-body");
    if (roiHead && roiBody && ec.roiCols && ec.roiRows) {
      roiHead.innerHTML = ec.roiCols.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
      roiBody.innerHTML = ec.roiRows
        .map(
          (r) => `
        <tr>
          <td class="roi-col-axis">
            <span class="roi-axis-num" dir="ltr">${escapeHtml(r.num || "")}</span>
            <strong>${escapeHtml(r.axis)}</strong>
          </td>
          <td class="roi-col-status">${escapeHtml(r.statusQuo)}</td>
          <td class="roi-col-impact">${escapeHtml(r.impact)}</td>
          <td class="roi-col-outcome">${escapeHtml(r.outcome)}</td>
        </tr>
      `
        )
        .join("");
    }

    const transGrid = document.getElementById("econ-transparency-grid");
    if (transGrid && ec.transparencyItems) {
      transGrid.innerHTML = ec.transparencyItems
        .map(
          (item) => `
        <div class="transparency-card">
          <div class="transparency-card-head">
            <span class="transparency-dot" aria-hidden="true"></span>
            <h4>${escapeHtml(item.title)}</h4>
          </div>
          <p>${escapeHtml(item.desc)}</p>
        </div>
      `
        )
        .join("");
    }

    const renderList = (elId, items) => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.innerHTML = items
        .map(
          (it) => `
        <div class="econ-driver-row">
          <span class="econ-driver-num" dir="ltr">${escapeHtml(it.num)}</span>
          <div>
            <h4>${escapeHtml(it.title)}</h4>
            <p>${escapeHtml(it.desc)}</p>
          </div>
        </div>
      `
        )
        .join("");
    };

    renderList("econ-fleet-list", ec.fleetDrivers);
    renderList("econ-plant-list", ec.plantDrivers);

    const headRow = document.getElementById("econ-compare-head");
    const bodyEl = document.getElementById("econ-compare-body");
    if (headRow && bodyEl) {
      headRow.innerHTML = ec.compareCols.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
      bodyEl.innerHTML = ec.compareRows
        .map(
          (r) => `
        <tr>
          <td class="col-metric">${escapeHtml(r.metric)}</td>
          <td class="col-trad">${escapeHtml(r.traditional)}</td>
          <td class="col-mt">${escapeHtml(r.minetech)}</td>
        </tr>
      `
        )
        .join("");
    }
  }

  function renderStandards() {
    const st = dict().standards;
    document.getElementById("standards-list").innerHTML = st.standardsList
      .map(
        (row) => `
      <div class="data-row">
        <span class="data-key" dir="ltr">${escapeHtml(row.code)}</span>
        <span class="data-val">${escapeHtml(row.desc)}</span>
      </div>
    `
      )
      .join("");

    document.getElementById("oem-list").innerHTML = st.oemGroups
      .map(
        (row) => `
      <div class="data-row">
        <span class="data-key" dir="ltr">${escapeHtml(row.brand)}</span>
        <span class="data-val">${escapeHtml(row.detail)}</span>
      </div>
    `
      )
      .join("");

    document.getElementById("arch-specs").innerHTML = st.archSpecs
      .map(
        (sp) => `
      <div class="arch-spec-cell">
        <strong>${escapeHtml(sp.k)}</strong>
        <span>${escapeHtml(sp.v)}</span>
      </div>
    `
      )
      .join("");
  }

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    const items = CFG.gallery.filter(
      (item) => activeGalleryFilter === "all" || item.category === activeGalleryFilter
    );

    grid.innerHTML = items
      .map((item, idx) => {
        const title = item.title[currentLang] || item.title.fa;
        const caption = item.caption[currentLang] || item.caption.fa;
        return `
        <article class="gallery-card ${item.category === "mobile" ? "is-mobile-card" : ""}" data-gal-idx="${idx}" tabindex="0" role="button">
          <div class="gallery-thumb">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(title)}" loading="lazy">
            <span class="gallery-thumb-code" dir="ltr">${escapeHtml(item.code)}</span>
          </div>
          <div class="gallery-card-body">
            <h3>${escapeHtml(title)}</h3>
            <p>${escapeHtml(caption)}</p>
          </div>
        </article>
      `;
      })
      .join("");

    grid.querySelectorAll(".gallery-card").forEach((card) => {
      const openCard = () => {
        const idx = Number(card.dataset.galIdx);
        const mapped = items.map((it) => ({
          src: it.image,
          code: it.code,
          title: it.title[currentLang] || it.title.fa,
          desc: it.caption[currentLang] || it.caption.fa
        }));
        openLightbox(mapped, idx);
      };
      card.addEventListener("click", openCard);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCard();
        }
      });
    });
  }

  function renderVideos() {
    const vDict = dict().videos;
    document.getElementById("yt-topics-list").innerHTML = vDict.topics
      .map((t) => `<li>${escapeHtml(t)}</li>`)
      .join("");

    const embedGrid = document.getElementById("videos-embed-grid");
    const allVideos = (CFG.videos || []).filter((v) => v.youtubeId && v.youtubeId.trim().length > 0);

    // Filter by selected video language tab
    let list = allVideos.filter(
      (v) => activeVideoFilter === "all" || v.audioLang === activeVideoFilter
    );

    // Prioritize videos matching the active UI language first when viewing "all"
    if (activeVideoFilter === "all") {
      const matching = list.filter((v) => v.audioLang === currentLang);
      const others = list.filter((v) => v.audioLang !== currentLang);
      list = [...matching, ...others];
    }

    if (list.length === 0) {
      embedGrid.hidden = true;
      embedGrid.innerHTML = "";
      return;
    }

    // Make the lead video span full-width when total is odd so the 2-col grid stays balanced
    const featureLead = list.length % 2 === 1;

    embedGrid.hidden = false;
    embedGrid.innerHTML = list
      .map((v, idx) => {
        const title = (v.title && (v.title[currentLang] || v.title.fa)) || "";
        const summary = (v.summary && (v.summary[currentLang] || v.summary.fa)) || "";
        const thumb = v.thumbnail || `https://i.ytimg.com/vi/${encodeURIComponent(v.youtubeId)}/hqdefault.jpg`;
        const langBadge = (vDict.langBadge && vDict.langBadge[v.audioLang]) || v.audioLang.toUpperCase();
        const ytWatchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(v.youtubeId)}`;
        const isFeatured = featureLead && idx === 0;
        const isPlant = (v.code || "").includes("PLANT");

        return `
        <article class="video-embed-card ${isFeatured ? "is-featured-video" : ""}">
          <div class="video-facade" data-yt-id="${escapeHtml(v.youtubeId)}" data-yt-title="${escapeHtml(title)}">
            <img src="${escapeHtml(thumb)}" alt="${escapeHtml(title)}" loading="lazy">
            <span class="video-lang-pill">${escapeHtml(langBadge)}</span>
            <button type="button" class="video-play-btn" aria-label="${escapeHtml(vDict.watchBtn)}">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="8,5 19,12 8,19"/>
              </svg>
            </button>
          </div>
          <div class="video-embed-body">
            <div class="video-embed-meta">
              <span class="mono-tag ${isPlant ? "mono-teal" : ""}" dir="ltr">${escapeHtml(v.code || "VIDEO")}</span>
              <span class="mono-dim" dir="ltr">YOUTUBE HD</span>
            </div>
            <h3>${escapeHtml(title)}</h3>
            <p>${escapeHtml(summary)}</p>
            <div class="video-embed-actions">
              <button type="button" class="video-inline-trigger" data-play-card="${idx}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="6,4 20,12 6,20"/>
                </svg>
                <span>${escapeHtml(vDict.playInline || vDict.watchBtn)}</span>
              </button>
              <a href="${ytWatchUrl}" target="_blank" rel="noopener noreferrer" class="video-ext-link">
                <span>${escapeHtml(vDict.openOnYoutube || "YouTube")}</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
              </a>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    const mountIframe = (facade) => {
      if (!facade || facade.dataset.playing) return;
      facade.dataset.playing = "1";
      const id = facade.dataset.ytId;
      const t = facade.dataset.ytTitle || "MineTech Pro Video";
      trackEvent(`video/play-${id}`, `Played Video (${id})`);
      facade.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${escapeHtml(t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    };

    embedGrid.querySelectorAll(".video-facade").forEach((facade) => {
      facade.addEventListener("click", () => mountIframe(facade));
    });

    embedGrid.querySelectorAll(".video-inline-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".video-embed-card");
        const facade = card ? card.querySelector(".video-facade") : null;
        mountIframe(facade);
      });
    });

    embedGrid.querySelectorAll(".video-ext-link").forEach((link) => {
      link.addEventListener("click", () => {
        const card = link.closest(".video-embed-card");
        const facade = card ? card.querySelector(".video-facade") : null;
        const id = facade ? facade.dataset.ytId : "youtube";
        trackEvent(`video/youtube-${id}`, `Opened Video on YouTube (${id})`);
      });
    });
  }

  function applyContactConfig() {
    const c = CFG.contact;
    const bindTrack = (el, path, title) => {
      if (!el || el.dataset.trackBound) return;
      el.dataset.trackBound = "1";
      el.addEventListener("click", () => trackEvent(path, title));
    };

    const ytLink = document.getElementById("yt-channel-link");
    if (ytLink) {
      ytLink.href = c.youtubeChannelUrl;
      bindTrack(ytLink, "contact/youtube-channel", "Clicked YouTube Channel Banner");
    }

    const phone = document.getElementById("contact-phone");
    if (phone) {
      phone.href = "tel:" + c.phoneRaw;
      phone.querySelector(".channel-value").textContent = c.phoneDisplay;
      bindTrack(phone, "contact/phone", "Clicked Direct Phone");
    }
    const tg = document.getElementById("contact-telegram");
    if (tg) {
      tg.href = c.telegramUrl;
      tg.querySelector(".channel-value").textContent = c.telegramUrl.replace(/^https?:\/\//, "");
      bindTrack(tg, "contact/telegram", "Clicked Telegram Contact");
    }
    const wa = document.getElementById("contact-whatsapp");
    if (wa) {
      wa.href = c.whatsappUrl;
      bindTrack(wa, "contact/whatsapp", "Clicked WhatsApp Contact");
    }
    const em = document.getElementById("contact-email");
    if (em) {
      em.href = "mailto:" + c.email;
      em.querySelector(".channel-value").textContent = c.email;
      bindTrack(em, "contact/email", "Clicked Email Contact");
    }
    const yt = document.getElementById("contact-youtube");
    if (yt) {
      yt.href = c.youtubeChannelUrl;
      yt.querySelector(".channel-value").textContent = "youtube.com/" + c.youtubeHandle;
      bindTrack(yt, "contact/youtube", "Clicked YouTube Contact Card");
    }
  }

  /* --------------------------------------------------------------------------
     HIGH-PRECISION ZOOMABLE LIGHTBOX VIEWER (UP TO 300% + DRAG PAN)
     -------------------------------------------------------------------------- */
  function applyLightboxZoom(newZoom) {
    lbZoom = Math.max(1, Math.min(3.2, Number(newZoom.toFixed(2))));

    if (lbZoom <= 1.01) {
      lbZoom = 1;
      lbStage.classList.remove("is-zoomed", "is-dragging");
      lbImg.style.width = "";
      lbImg.style.height = "";
      lbZoomLevelEl.textContent = "FIT";
      lbStage.scrollTo({ left: 0, top: 0 });
      return;
    }

    lbStage.classList.add("is-zoomed");
    const baseW = Math.max(lbImg.naturalWidth || 1024, Math.min(window.innerWidth * 0.9, 1180));
    lbImg.style.width = Math.round(baseW * lbZoom) + "px";
    lbImg.style.height = "auto";
    lbZoomLevelEl.textContent = Math.round(lbZoom * 100) + "%";
  }

  function stepLightboxZoom(direction) {
    if (direction > 0) {
      const next = LB_ZOOM_STEPS.find((z) => z > lbZoom + 0.05);
      applyLightboxZoom(next || LB_ZOOM_STEPS[LB_ZOOM_STEPS.length - 1]);
    } else {
      const prevList = LB_ZOOM_STEPS.filter((z) => z < lbZoom - 0.05);
      applyLightboxZoom(prevList.length ? prevList[prevList.length - 1] : 1);
    }
  }

  function openLightbox(items, startIndex) {
    lightboxItems = items;
    lightboxIndex = startIndex || 0;
    updateLightboxSlide();
    lightboxEl.classList.add("is-open");
    lightboxEl.setAttribute("aria-hidden", "false");
    body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    applyLightboxZoom(1);
    lightboxEl.classList.remove("is-open");
    lightboxEl.setAttribute("aria-hidden", "true");
    body.classList.remove("lightbox-open");
  }

  function updateLightboxSlide() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    applyLightboxZoom(1);
    lbImg.src = item.src;
    lbImg.alt = item.title || "MineTech Pro";
    if (lbOpenRawLink) lbOpenRawLink.href = item.src;
    lbCode.textContent = item.code || "MINETECH PRO";
    lbCounter.textContent =
      lightboxItems.length > 1
        ? `${String(lightboxIndex + 1).padStart(2, "0")} / ${String(lightboxItems.length).padStart(2, "0")}`
        : "";
    lbTitle.textContent = item.title || "";
    lbDesc.textContent = item.desc || "";
    lbPrevBtn.style.display = lightboxItems.length > 1 ? "grid" : "none";
    lbNextBtn.style.display = lightboxItems.length > 1 ? "grid" : "none";
  }

  function stepLightbox(delta) {
    if (lightboxItems.length <= 1) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    updateLightboxSlide();
  }

  /* --------------------------------------------------------------------------
     LANGUAGE APPLICATION (FA / EN / AR)
     -------------------------------------------------------------------------- */
  function setLanguage(lang) {
    if (!I18N[lang]) lang = "fa";
    currentLang = lang;
    try {
      localStorage.setItem("minetech_lang", lang);
    } catch (_) {}

    const d = dict();
    document.documentElement.lang = lang;
    document.documentElement.dir = d.dir;
    document.title = d.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", d.metaDescription);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = getByPath(d, el.dataset.i18n);
      if (typeof val === "string") el.textContent = val;
    });

    renderMenuChapters();
    renderHeritage();
    renderExtractionTabs();
    renderPlant();
    renderWarehouse();
    renderMobile();
    renderEconomics();
    renderStandards();
    renderGallery();
    renderVideos();
    bindStaticZoomTriggers();
    requestAnimationFrame(syncHeaderHeight);
  }

  function bindStaticZoomTriggers() {
    document.querySelectorAll(".clickable-zoom").forEach((img) => {
      if (img.dataset.zoomBound) return;
      img.dataset.zoomBound = "1";
      img.addEventListener("click", () => {
        const src = img.dataset.zoomSrc || img.src;
        const code = img.dataset.zoomCode || "MINETECH PRO";
        const found = CFG.gallery.find((g) => g.image === src);
        const title =
          img.dataset.zoomTitle ||
          (found ? found.title[currentLang] || found.title.fa : img.alt);
        const desc =
          img.dataset.zoomDesc ||
          (found ? found.caption[currentLang] || found.caption.fa : "");
        openLightbox([{ src, code, title, desc }], 0);
      });
    });
  }

  /* --------------------------------------------------------------------------
     EVENT WIRING & BOOTSTRAP
     -------------------------------------------------------------------------- */
  function init() {
    applyContactConfig();

    // Language buttons (in both top bar and architectural overlay menu)
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.dataset.lang;
        if (lang !== currentLang) trackEvent(`lang/${lang}`, `Switched Language (${lang.toUpperCase()})`);
        setLanguage(lang);
      });
    });

    // Menu & Panorama triggers
    coverEnterBtn.addEventListener("click", () => {
      trackEvent("click/enter-platform", "Clicked Explore Platform Cover Button");
      openMenu();
    });
    menuOpenBtn.addEventListener("click", openMenu);
    menuCloseBtn.addEventListener("click", closeMenu);
    menuViewAllBtn.addEventListener("click", () => {
      trackEvent("view/all-sections", "Clicked View All Sections");
      unlockSite("heritage");
    });
    menuReturnCoverBtn.addEventListener("click", lockToPanorama);
    returnPanoramaBtn.addEventListener("click", lockToPanorama);
    brandHomeBtn.addEventListener("click", lockToPanorama);
    footerPanoramaBtn.addEventListener("click", lockToPanorama);

    const openExtractionZoom = () => {
      const tab = dict().extraction.tabs[activeExtractionIdx];
      if (!tab) return;
      const imgs = getTabImages(tab);
      const items = imgs.map((src) => ({
        src,
        code: tab.code,
        title: tab.headline,
        desc: tab.desc
      }));
      openLightbox(items, activeExtractionSubView);
    };

    extZoomBtn.addEventListener("click", openExtractionZoom);
    extImgEl.addEventListener("click", openExtractionZoom);

    const whHeroZoomBtn = document.getElementById("wh-hero-zoom-btn");
    const whHeroImgEl = document.getElementById("wh-hero-img");
    if (whHeroZoomBtn && whHeroImgEl) {
      whHeroZoomBtn.addEventListener("click", () => whHeroImgEl.click());
    }

    // Gallery filters
    document.querySelectorAll("#gallery-filters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGalleryFilter = btn.dataset.filter;
        document.querySelectorAll("#gallery-filters .filter-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderGallery();
      });
    });

    // Video language filters
    document.querySelectorAll("#video-filters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeVideoFilter = btn.dataset.vfilter;
        document.querySelectorAll("#video-filters .filter-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderVideos();
      });
    });

    // Lightbox events & zoom/pan controls
    lbCloseBtn.addEventListener("click", closeLightbox);
    lbBackdrop.addEventListener("click", closeLightbox);
    lbPrevBtn.addEventListener("click", () => stepLightbox(-1));
    lbNextBtn.addEventListener("click", () => stepLightbox(1));
    lbZoomInBtn.addEventListener("click", () => stepLightboxZoom(1));
    lbZoomOutBtn.addEventListener("click", () => stepLightboxZoom(-1));
    lbZoomResetBtn.addEventListener("click", () => applyLightboxZoom(1));

    // Click image to toggle 200% reading zoom (ignore after drag)
    lbImg.addEventListener("click", () => {
      if (lbMovedDuringDrag) {
        lbMovedDuringDrag = false;
        return;
      }
      if (lbZoom <= 1.01) {
        applyLightboxZoom(2.0);
      } else {
        applyLightboxZoom(1);
      }
    });

    // Mouse wheel zoom inside lightbox stage
    lbStage.addEventListener(
      "wheel",
      (e) => {
        if (!lightboxEl.classList.contains("is-open")) return;
        if (e.ctrlKey || lbZoom <= 1.01) {
          e.preventDefault();
          stepLightboxZoom(e.deltaY < 0 ? 1 : -1);
        }
      },
      { passive: false }
    );

    // Drag-to-pan when zoomed in
    lbStage.addEventListener("mousedown", (e) => {
      if (lbZoom <= 1.01 || e.button !== 0) return;
      lbIsDragging = true;
      lbMovedDuringDrag = false;
      lbDragStartX = e.clientX;
      lbDragStartY = e.clientY;
      lbScrollStartX = lbStage.scrollLeft;
      lbScrollStartY = lbStage.scrollTop;
      lbStage.classList.add("is-dragging");
    });

    window.addEventListener("mousemove", (e) => {
      if (!lbIsDragging) return;
      const dx = e.clientX - lbDragStartX;
      const dy = e.clientY - lbDragStartY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) lbMovedDuringDrag = true;
      lbStage.scrollLeft = lbScrollStartX - dx;
      lbStage.scrollTop = lbScrollStartY - dy;
    });

    window.addEventListener("mouseup", () => {
      if (!lbIsDragging) return;
      lbIsDragging = false;
      lbStage.classList.remove("is-dragging");
    });

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (lightboxEl.classList.contains("is-open")) {
          closeLightbox();
        } else if (archMenu.classList.contains("is-open")) {
          closeMenu();
        }
      } else if (lightboxEl.classList.contains("is-open")) {
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
        if (e.key === "+" || e.key === "=") stepLightboxZoom(1);
        if (e.key === "-") stepLightboxZoom(-1);
        if (e.key === "0") applyLightboxZoom(1);
      }
    });

    // Load saved language or default to Persian (fa)
    let savedLang = "fa";
    try {
      const stored = localStorage.getItem("minetech_lang");
      if (stored && I18N[stored]) savedLang = stored;
    } catch (_) {}
    setLanguage(savedLang);
    syncHeaderHeight();

    window.addEventListener("resize", syncHeaderHeight, { passive: true });
    if (topBar && typeof ResizeObserver === "function") {
      const headerRo = new ResizeObserver(syncHeaderHeight);
      headerRo.observe(topBar);
    }

    // Respect direct section hashes if someone shares a deep link (e.g. #plant)
    const initialHash = window.location.hash.replace("#", "").trim();
    if (initialHash && document.getElementById(initialHash)) {
      unlockSite(initialHash);
    }
  }

  init();
})();
