// Conditional Popover API polyfill (only when native support is missing)
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Native <dialog> light-dismiss fallback for browsers without closedby="any"
  function attachDialogLightDismissFallback(dialogEl) {
    if (!dialogEl || "closedBy" in HTMLDialogElement.prototype) return;
    dialogEl.addEventListener("click", (event) => {
      if (event.target !== dialogEl) return;
      const rect = dialogEl.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialogEl.close();
      }
    });
  }

  const fraudDialog = document.getElementById("fraudDialog");
  const disclosureDialog = document.getElementById("disclosureDialog");
  const insightDialog = document.getElementById("insightDialog");

  [fraudDialog, disclosureDialog, insightDialog].forEach(attachDialogLightDismissFallback);

  // 2. Floating Compact Compliance Notice + On-Demand Modal
  const SNOOZE_KEY = "maius_fraud_notice_snooze_until";
  const fraudRibbon = document.getElementById("fraudNoticeBar");
  const btnDismissRibbon = document.getElementById("btnDismissFraudBar");
  const snoozeCheckbox = document.getElementById("fraudSnoozeCheckbox");

  function snoozeFraudNoticeForOneDay() {
    const oneDayMs = 24 * 60 * 60 * 1000;
    localStorage.setItem(SNOOZE_KEY, String(Date.now() + oneDayMs));
    if (fraudRibbon) fraudRibbon.hidden = true;
  }

  function openFraudModal() {
    if (!fraudDialog) return;
    if (snoozeCheckbox) snoozeCheckbox.checked = false;
    fraudDialog.showModal();
  }

  const snoozeUntil = Number(localStorage.getItem(SNOOZE_KEY) || "0");
  if (fraudRibbon && (!snoozeUntil || Date.now() > snoozeUntil)) {
    fraudRibbon.hidden = false;
  }

  if (btnDismissRibbon) {
    btnDismissRibbon.addEventListener("click", snoozeFraudNoticeForOneDay);
  }

  if (fraudDialog) {
    fraudDialog.addEventListener("close", () => {
      if (snoozeCheckbox && snoozeCheckbox.checked) {
        snoozeFraudNoticeForOneDay();
      }
    });
  }

  document.querySelectorAll("[data-open-fraud]").forEach((btn) => {
    btn.addEventListener("click", () => openFraudModal());
  });

  // 3. Unified Responsive Site Navigation & Full-Width Mega-Menus (navbar guide)
  const siteHeader = document.getElementById("siteHeader");
  const headerInner = document.getElementById("headerInner");
  const siteMenu = document.getElementById("site-menu");
  const dropdownItems = Array.from(document.querySelectorAll(".nav-dropdown"));
  const canHover = window.matchMedia("(hover: hover)");
  let lastCollapsedHeaderWidth = 0;

  function updateMegaTopPosition() {
    if (!siteHeader) return;
    const bottom = Math.round(siteHeader.getBoundingClientRect().bottom);
    document.documentElement.style.setProperty("--mega-top", `${bottom}px`);
  }

  function closeAllMegaMenus() {
    dropdownItems.forEach((item) => {
      const panel = item.querySelector(".mega-menu-panel");
      const trigger = item.querySelector(".dropdown-trigger");
      if (panel && panel.matches(":popover-open, .\\:popover-open")) {
        try {
          panel.hidePopover();
        } catch {
          // Ignore
        }
      }
      if (trigger) trigger.setAttribute("aria-expanded", "false");
      delete item.dataset.hoverPreview;
    });
  }

  function closeNarrowMenu() {
    if (siteMenu && siteMenu.matches(":popover-open, .\\:popover-open")) {
      try {
        siteMenu.hidePopover();
      } catch {
        // Ignore
      }
    }
  }

  function syncNavLayout() {
    if (!siteHeader || !headerInner || !siteMenu) return;

    const wasWide = siteHeader.classList.contains("is-wide");
    const wasMenuOpen = !wasWide && siteMenu.matches(":popover-open, .\\:popover-open");
    const currentHeaderWidth = siteHeader.getBoundingClientRect().width;

    // While collapsed, only re-measure when header width grows
    if (!wasWide && currentHeaderWidth <= lastCollapsedHeaderWidth) {
      return;
    }

    siteHeader.classList.add("is-measuring");
    siteHeader.classList.add("is-wide");

    siteMenu.removeAttribute("popover");
    const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth + 1;

    if (fitsInline) {
      lastCollapsedHeaderWidth = 0;
      dropdownItems.forEach((item) => {
        const trigger = item.querySelector(".dropdown-trigger");
        const panel = item.querySelector(".mega-menu-panel");
        if (!panel || !trigger) return;
        panel.setAttribute("popover", "auto");
        panel.hidden = false;
        trigger.setAttribute("aria-expanded", panel.matches(":popover-open, .\\:popover-open") ? "true" : "false");
      });
    } else {
      siteHeader.classList.remove("is-wide");
      lastCollapsedHeaderWidth = currentHeaderWidth;
      siteMenu.setAttribute("popover", "auto");

      dropdownItems.forEach((item) => {
        const trigger = item.querySelector(".dropdown-trigger");
        const panel = item.querySelector(".mega-menu-panel");
        if (!panel || !trigger) return;
        panel.removeAttribute("popover");
        panel.hidden = true;
        trigger.setAttribute("aria-expanded", "false");
      });

      if (wasMenuOpen) {
        try {
          siteMenu.showPopover();
        } catch {
          // Ignore
        }
      }
    }

    requestAnimationFrame(() => {
      siteHeader.classList.remove("is-measuring");
      updateMegaTopPosition();
    });
  }

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".dropdown-trigger");
    const panel = item.querySelector(".mega-menu-panel");
    if (!trigger || !panel) return;

    panel.addEventListener("toggle", (event) => {
      if (!siteHeader.classList.contains("is-wide")) return;
      const isOpen = event.newState === "open";
      trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (isOpen) {
        updateMegaTopPosition();
      } else {
        delete item.dataset.hoverPreview;
      }
    });

    trigger.addEventListener("click", (event) => {
      if (!siteHeader.classList.contains("is-wide")) {
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
        return;
      }

      if (item.dataset.hoverPreview === "true") {
        delete item.dataset.hoverPreview;
        event.preventDefault();
      }
    });

    item.addEventListener("pointerenter", (event) => {
      if (!siteHeader.classList.contains("is-wide")) return;
      if (!canHover.matches || event.pointerType === "touch") return;
      if (!panel.matches(":popover-open, .\\:popover-open")) {
        updateMegaTopPosition();
        item.dataset.hoverPreview = "true";
        try {
          panel.showPopover({ source: trigger });
        } catch {
          try {
            panel.showPopover();
          } catch {
            // Ignore
          }
        }
      }
    });

    item.addEventListener("pointerleave", () => {
      if (!siteHeader.classList.contains("is-wide")) return;
      if (item.dataset.hoverPreview === "true") {
        delete item.dataset.hoverPreview;
        try {
          panel.hidePopover();
        } catch {
          // Ignore
        }
      }
    });

    item.addEventListener("focusout", (event) => {
      if (!siteHeader.classList.contains("is-wide")) return;
      if (event.relatedTarget && !item.contains(event.relatedTarget)) {
        delete item.dataset.hoverPreview;
        if (panel.matches(":popover-open, .\\:popover-open")) {
          try {
            panel.hidePopover();
          } catch {
            // Ignore
          }
        }
      }
    });
  });

  document.querySelectorAll("[data-close-nav]").forEach((el) => {
    el.addEventListener("click", () => {
      closeAllMegaMenus();
      closeNarrowMenu();
    });
  });

  if (typeof ResizeObserver !== "undefined" && siteHeader && siteMenu) {
    const navObserver = new ResizeObserver(() => syncNavLayout());
    navObserver.observe(siteHeader);
    navObserver.observe(siteMenu);
  }
  syncNavLayout();

  // Shrinking header fallback + mega-menu top coordinate sync
  const supportsScrollTimeline = CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");
  window.addEventListener(
    "scroll",
    () => {
      if (!supportsScrollTimeline && siteHeader) {
        siteHeader.classList.toggle("is-scrolled", window.scrollY > 40);
      }
      updateMegaTopPosition();
    },
    { passive: true }
  );

  const disclosureNavLink = document.querySelector('.nav-top-link[href="#disclosures"]');
  const disclosureSection = document.getElementById("disclosures");
  if (disclosureNavLink && disclosureSection && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            disclosureNavLink.setAttribute("aria-current", "location");
          } else {
            disclosureNavLink.removeAttribute("aria-current");
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px" }
    );
    sectionObserver.observe(disclosureSection);
  }

  // 4. Radiant Daylight Hero 3-Tab Switcher + Ambient Reel
  const heroReel = document.getElementById("heroReel");
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroTabs = Array.from(document.querySelectorAll("[data-hero-tab]"));
  const reelToggleBtn = document.getElementById("btnReelToggle");
  const heroBadgeText = document.getElementById("heroBadgeText");
  const heroEyebrow = document.getElementById("heroEyebrow");
  const heroTitle = document.getElementById("heroTitle");
  const heroDesc = document.getElementById("heroDesc");
  const heroPrimaryCta = document.getElementById("heroPrimaryCta");
  const heroSecondaryCta = document.getElementById("heroSecondaryCta");

  let activeSlideIdx = 0;
  let reelPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let reelTimer = null;

  function renderHeroContent(idx) {
    const slideData = MAIUS_DATA.heroSlides?.[idx];
    if (!slideData) return;

    if (heroBadgeText) heroBadgeText.textContent = slideData.badge;
    if (heroEyebrow) heroEyebrow.textContent = slideData.eyebrow;
    if (heroTitle) {
      heroTitle.innerHTML = `${slideData.titleLine1}<br><span class="hero-title-accent">${slideData.titleAccent}</span>${slideData.titleLine2}`;
    }
    if (heroDesc) heroDesc.textContent = slideData.description;
    if (heroPrimaryCta && slideData.primaryCta) {
      heroPrimaryCta.innerHTML = `<span>${slideData.primaryCta.label}</span><span class="btn-arrow" aria-hidden="true">→</span>`;
      heroPrimaryCta.href = slideData.primaryCta.href;
      if (slideData.primaryCta.division) {
        heroPrimaryCta.setAttribute("data-select-division", slideData.primaryCta.division);
      } else {
        heroPrimaryCta.removeAttribute("data-select-division");
      }
    }
    if (heroSecondaryCta && slideData.secondaryCta) {
      heroSecondaryCta.textContent = slideData.secondaryCta.label;
      heroSecondaryCta.href = slideData.secondaryCta.href;
    }
  }

  function setHeroSlide(idx) {
    if (!heroSlides.length) return;
    activeSlideIdx = (idx + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === activeSlideIdx);
    });
    heroTabs.forEach((tab, i) => {
      const selected = i === activeSlideIdx;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
    });
    renderHeroContent(activeSlideIdx);
  }

  function updateReelPlayState() {
    if (!heroReel || !reelToggleBtn) return;
    heroReel.classList.toggle("is-paused", reelPaused);
    reelToggleBtn.textContent = reelPaused ? "▶ 모션 재생" : "⏸ 모션 정지";
    reelToggleBtn.setAttribute("aria-pressed", reelPaused ? "true" : "false");

    if (reelTimer) {
      clearInterval(reelTimer);
      reelTimer = null;
    }
    if (!reelPaused && heroSlides.length > 1) {
      reelTimer = setInterval(() => {
        setHeroSlide(activeSlideIdx + 1);
      }, 8000);
    }
  }

  heroTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      setHeroSlide(idx);
      if (reelTimer) {
        clearInterval(reelTimer);
        updateReelPlayState();
      }
    });

    tab.addEventListener("keydown", (event) => {
      let nextIdx = null;
      if (event.key === "ArrowRight") nextIdx = (idx + 1) % heroTabs.length;
      else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + heroTabs.length) % heroTabs.length;
      else if (event.key === "Home") nextIdx = 0;
      else if (event.key === "End") nextIdx = heroTabs.length - 1;

      if (nextIdx !== null) {
        event.preventDefault();
        setHeroSlide(nextIdx);
        heroTabs[nextIdx].focus();
      }
    });
  });

  if (reelToggleBtn) {
    reelToggleBtn.addEventListener("click", () => {
      reelPaused = !reelPaused;
      updateReelPlayState();
    });
  }
  updateReelPlayState();

  // 5. Render Bento Credentials with Minimal Line Icons
  const CREDENTIAL_ICONS = {
    building: `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01"/><path d="M9 12v.01"/><path d="M9 15v.01"/><path d="M9 18v.01"/></svg>`,
    capital: `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    license: `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    governance: `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`
  };

  function renderCredentials() {
    const grid = document.getElementById("credentialsGrid");
    if (!grid || !MAIUS_DATA.credentials) return;

    grid.innerHTML = MAIUS_DATA.credentials
      .map(
        (c) => `
      <div class="credential-cell">
        <div class="credential-top-row">
          <span class="credential-kicker">${c.kicker}</span>
          <span class="credential-icon">${CREDENTIAL_ICONS[c.icon] || ""}</span>
        </div>
        <div class="credential-value tabular-nums">${c.value}</div>
        <div class="credential-label">${c.label}</div>
        <p class="credential-detail">${c.detail}</p>
      </div>
    `
      )
      .join("");
  }

  function renderStrategies() {
    const grid = document.getElementById("strategyGrid");
    if (!grid || !MAIUS_DATA.divisions) return;

    grid.innerHTML = MAIUS_DATA.divisions
      .map(
        (div) => `
      <article class="strategy-card reveal-on-scroll" data-division-card="${div.id}">
        <div class="strategy-media">
          <img src="${div.image}" alt="${div.imageAlt}" width="1376" height="768" loading="lazy">
          <div class="strategy-media-scrim">
            <span class="strategy-tag">${div.badge}</span>
            <h3 class="strategy-div-name">${div.name}</h3>
            <p class="strategy-div-sub">${div.sub}</p>
          </div>
        </div>
        <div class="strategy-body">
          <p class="strategy-lead">${div.lead}</p>
          <div class="strategy-highlights">
            ${(div.highlights || []).map((h) => `<span class="strategy-highlight-chip">${h}</span>`).join("")}
          </div>
          <ul class="strategy-list">
            ${div.strategies
              .map(
                (item) => `
              <li>
                <strong>${item.name}</strong>
                <span>${item.desc}</span>
              </li>
            `
              )
              .join("")}
          </ul>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderCapabilityMatrix() {
    const accordion = document.getElementById("capabilityAccordion");
    if (!accordion || !MAIUS_DATA.capabilities) return;

    accordion.innerHTML = MAIUS_DATA.capabilities
      .map(
        (cap, idx) => `
      <details data-cap-division="${cap.divisionId}" ${idx === 0 ? "open" : ""}>
        <summary>
          <span class="cap-row-main">
            <span class="cap-num tabular-nums">${cap.num}</span>
            <span class="cap-title">${cap.title}</span>
            <span class="cap-summary-short">${cap.summary}</span>
            <span class="cap-div-tag">${cap.divisionLabel}</span>
          </span>
        </summary>
        <div class="cap-detail-body">
          <ul class="cap-detail-bullets">
            ${cap.details.map((line) => `<li>${line}</li>`).join("")}
          </ul>
          <div class="cap-detail-meta">
            <div class="cap-meta-block">
              <span>TARGET INVESTORS</span>
              <strong>${cap.target}</strong>
            </div>
            <div class="cap-meta-block">
              <span>RISK DISCIPLINE</span>
              <strong>${cap.riskControl}</strong>
            </div>
          </div>
        </div>
      </details>
    `
      )
      .join("");
  }

  let activeDivisionFilter = "all";
  function applyDivisionFilter(divId) {
    activeDivisionFilter = divId || "all";
    document.querySelectorAll("[data-division-filter]").forEach((btn) => {
      const match = btn.getAttribute("data-division-filter") === activeDivisionFilter;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-pressed", match ? "true" : "false");
    });

    document.querySelectorAll("[data-division-card]").forEach((card) => {
      const id = card.dataset.divisionCard;
      if (id === "corporate-management") {
        card.hidden = false;
        return;
      }
      card.hidden = activeDivisionFilter !== "all" && id !== activeDivisionFilter;
      card.classList.toggle("is-highlighted", activeDivisionFilter !== "all" && id === activeDivisionFilter);
    });

    document.querySelectorAll("#capabilityAccordion details").forEach((det) => {
      const id = det.getAttribute("data-cap-division");
      det.hidden = activeDivisionFilter !== "all" && id !== activeDivisionFilter;
    });
  }

  document.querySelectorAll("[data-division-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyDivisionFilter(btn.getAttribute("data-division-filter"));
    });
  });

  document.addEventListener("click", (event) => {
    const selectBtn = event.target.closest("[data-select-division]");
    if (selectBtn) {
      applyDivisionFilter(selectBtn.getAttribute("data-select-division"));
    }

    const jumpBtn = event.target.closest("[data-jump-division]");
    if (jumpBtn) {
      const targetDiv = jumpBtn.getAttribute("data-jump-division");
      if (targetDiv === "corporate-management") {
        applyDivisionFilter("all");
        const supportEl = document.querySelector('[data-division-card="corporate-management"]');
        if (supportEl) supportEl.scrollIntoView({ behavior: "smooth" });
      } else {
        applyDivisionFilter(targetDiv);
        const capSection = document.getElementById("capabilities");
        if (capSection) capSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  });

  // 6. MAIUS Perspectives (House Views & Research Insights)
  let activeInsightCategory = "all";

  function getAllInsights() {
    if (!MAIUS_DATA.perspectives) return [];
    return [MAIUS_DATA.perspectives.featured, ...(MAIUS_DATA.perspectives.articles || [])].filter(Boolean);
  }

  function renderPerspectives() {
    const featuredEl = document.getElementById("featuredInsight");
    const gridEl = document.getElementById("insightsGrid");
    const disclaimerEl = document.getElementById("perspectivesDisclaimer");
    if (!MAIUS_DATA.perspectives) return;

    const { featured, articles, disclaimer } = MAIUS_DATA.perspectives;
    if (disclaimerEl) disclaimerEl.textContent = disclaimer;

    if (featuredEl && featured) {
      const showFeatured = activeInsightCategory === "all" || featured.category === activeInsightCategory;
      featuredEl.innerHTML = `
        <article class="featured-insight-card" ${showFeatured ? "" : "hidden"}>
          <div class="featured-insight-copy">
            <div>
              <div class="insight-meta-line">
                <span>${featured.tag}</span>
                <span class="insight-meta-muted">${featured.readTime} · ${featured.date}</span>
              </div>
              <h3 class="featured-insight-title" style="margin-top: 0.75rem;">${featured.title}</h3>
              <p class="featured-insight-summary" style="margin-top: 0.85rem;">${featured.summary}</p>
            </div>
            <div>
              <button type="button" class="btn-modern-outline" data-open-insight="${featured.id}">
                하우스 뷰 전문 읽기 <span class="btn-arrow" aria-hidden="true">→</span>
              </button>
            </div>
          </div>
          <div class="featured-insight-media">
            <img src="${featured.image}" alt="${featured.imageAlt}" width="1200" height="896" loading="lazy">
          </div>
        </article>
      `;
    }

    if (gridEl && articles) {
      gridEl.innerHTML = articles
        .map((art) => {
          const show = activeInsightCategory === "all" || art.category === activeInsightCategory;
          return `
          <article class="insight-card" ${show ? "" : "hidden"}>
            <div class="insight-card-media">
              <img src="${art.image}" alt="${art.imageAlt}" width="1200" height="675" loading="lazy">
            </div>
            <div class="insight-card-body">
              <div class="insight-meta-line">
                <span>${art.tag}</span>
                <span class="insight-meta-muted">${art.readTime} · ${art.date}</span>
              </div>
              <h3 class="insight-card-title">${art.title}</h3>
              <p class="insight-card-summary">${art.summary}</p>
              <button type="button" class="insight-read-btn" data-open-insight="${art.id}">
                아티클 전문 읽기 →
              </button>
            </div>
          </article>
        `;
        })
        .join("");
    }
  }

  document.querySelectorAll("[data-insight-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeInsightCategory = btn.getAttribute("data-insight-filter");
      document.querySelectorAll("[data-insight-filter]").forEach((b) => {
        const match = b === btn;
        b.classList.toggle("is-active", match);
        b.setAttribute("aria-pressed", match ? "true" : "false");
      });
      renderPerspectives();
    });
  });

  function openInsightById(id) {
    const item = getAllInsights().find((x) => x.id === id);
    if (!item || !insightDialog) return;

    document.getElementById("insightDialogTitle").textContent = item.title;
    document.getElementById("insightDialogMeta").textContent = `${item.tag} · ${item.author} · ${item.readTime} · ${item.date}`;

    const takeawaysEl = document.getElementById("insightDialogTakeaways");
    if (takeawaysEl) {
      takeawaysEl.innerHTML = `
        <strong>KEY TAKEAWAYS</strong>
        <ul>${(item.keyTakeaways || []).map((k) => `<li>${k}</li>`).join("")}</ul>
      `;
    }

    const paragraphsEl = document.getElementById("insightDialogParagraphs");
    if (paragraphsEl) {
      paragraphsEl.innerHTML = (item.body || []).map((p) => `<p>${p}</p>`).join("");
    }

    const disclaimerEl = document.getElementById("insightDialogDisclaimer");
    if (disclaimerEl && MAIUS_DATA.perspectives) {
      disclaimerEl.textContent = MAIUS_DATA.perspectives.disclaimer;
    }

    insightDialog.showModal();
  }

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-open-insight]");
    if (!btn) return;
    openInsightById(btn.getAttribute("data-open-insight"));
  });

  const insightContactBtn = document.getElementById("insightDialogContactBtn");
  if (insightContactBtn && insightDialog) {
    insightContactBtn.addEventListener("click", () => {
      insightDialog.close();
    });
  }

  // 7. Render Philosophy Pillars & 4-Stage Process
  function renderPhilosophy() {
    if (MAIUS_DATA.greeting) {
      const quoteEl = document.getElementById("ceoQuoteText");
      const roleEl = document.getElementById("ceoSignoffRole");
      const nameEl = document.getElementById("ceoSignoffName");
      if (quoteEl) quoteEl.textContent = `“${MAIUS_DATA.greeting.quote}”`;
      if (roleEl) roleEl.textContent = MAIUS_DATA.greeting.signoffRole;
      if (nameEl) nameEl.textContent = MAIUS_DATA.greeting.signoffName;
    }

    const stack = document.getElementById("pillarsStack");
    if (stack && MAIUS_DATA.principles) {
      stack.innerHTML = MAIUS_DATA.principles
        .map(
          (p) => `
        <article class="pillar-row reveal-on-scroll">
          <div class="pillar-num tabular-nums">${p.num}</div>
          <div>
            <span class="pillar-kicker">${p.kicker}</span>
            <h3>${p.title}</h3>
            <p>${p.detail}</p>
          </div>
        </article>
      `
        )
        .join("");
    }

    const processGrid = document.getElementById("processGrid");
    if (processGrid && MAIUS_DATA.processSteps) {
      processGrid.innerHTML = MAIUS_DATA.processSteps
        .map(
          (s) => `
        <div class="process-card">
          <span class="process-step-num tabular-nums">${s.step}</span>
          <span class="process-code">${s.code}</span>
          <h4>${s.title}</h4>
          <p>${s.desc}</p>
        </div>
      `
        )
        .join("");
    }
  }

  function renderCompanyFactsAndHistory() {
    const factsDl = document.getElementById("companyFactsDl");
    if (factsDl && MAIUS_DATA.company) {
      const c = MAIUS_DATA.company;
      const rows = [
        ["회사명", c.nameFull],
        ["대표이사", c.ceo],
        ["설립일", c.founded],
        ["자본금", c.capital],
        ["임직원", c.headcount],
        ["등록업무", c.licenses.join(" · ")],
        ["소재지", c.address],
        ["Tel / Fax", `${c.tel} / Fax. ${c.fax}`],
        ["이메일", c.email]
      ];
      factsDl.innerHTML = rows
        .map(
          ([k, v]) => `
        <div class="facts-row">
          <dt>${k}</dt>
          <dd class="tabular-nums">${v}</dd>
        </div>
      `
        )
        .join("");
    }

    const timelineEl = document.getElementById("historyTimeline");
    if (timelineEl && MAIUS_DATA.history) {
      timelineEl.innerHTML = MAIUS_DATA.history
        .map(
          (h) => `
        <li class="timeline-item">
          <div>
            <span class="timeline-date tabular-nums">${h.date}</span>
            <span class="timeline-tag">${h.tag}</span>
          </div>
          <p class="timeline-title">${h.title}</p>
        </li>
      `
        )
        .join("");
    }
  }

  // 8. Disclosure Center (경영공시 / 펀드공시 + hidden="until-found" beforematch sync)
  let activeDisclosureTab = "management";
  let activeCategory = "전체";
  let activeYear = "all";
  let searchText = "";

  const managementPanel = document.getElementById("managementPanel");
  const fundPanel = document.getElementById("fundPanel");
  const disclosureTabs = Array.from(document.querySelectorAll("[data-disclosure-tab]"));
  const disclosureTbody = document.getElementById("disclosureTbody");
  const disclosureCountText = document.getElementById("disclosureCountText");
  const yearSelect = document.getElementById("disclosureYearSelect");
  const searchInput = document.getElementById("disclosureSearchInput");

  function setDisclosureTab(tabName) {
    activeDisclosureTab = tabName;
    disclosureTabs.forEach((b) => {
      const isCurrent = b.getAttribute("data-disclosure-tab") === activeDisclosureTab;
      b.setAttribute("aria-selected", isCurrent ? "true" : "false");
    });

    if (managementPanel) {
      if (activeDisclosureTab === "management") {
        managementPanel.removeAttribute("hidden");
        managementPanel.setAttribute("tabindex", "0");
      } else {
        managementPanel.hidden = "until-found";
        managementPanel.removeAttribute("tabindex");
      }
    }

    if (fundPanel) {
      if (activeDisclosureTab === "fund") {
        fundPanel.removeAttribute("hidden");
        fundPanel.setAttribute("tabindex", "0");
      } else {
        fundPanel.hidden = "until-found";
        fundPanel.removeAttribute("tabindex");
      }
    }
  }

  disclosureTabs.forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      setDisclosureTab(tabBtn.getAttribute("data-disclosure-tab"));
    });
  });

  if (managementPanel) {
    managementPanel.addEventListener("beforematch", () => setDisclosureTab("management"));
  }
  if (fundPanel) {
    fundPanel.addEventListener("beforematch", () => setDisclosureTab("fund"));
  }

  function renderDisclosures() {
    if (!disclosureTbody) return;

    const list = (MAIUS_DATA.disclosures || []).filter((item) => {
      const catOk = activeCategory === "전체" || item.category === activeCategory;
      const yearOk = activeYear === "all" || item.year === activeYear;
      const q = searchText.trim().toLowerCase();
      const queryOk = !q || item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return catOk && yearOk && queryOk;
    });

    if (disclosureCountText) {
      disclosureCountText.textContent = `표시된 공시 ${list.length}건 (공식 공시 아카이브 기준)`;
    }

    if (list.length === 0) {
      disclosureTbody.innerHTML = `
        <tr>
          <td colspan="4" style="text-align: center; padding: 2.25rem; color: var(--ink-muted);">
            조건에 일치하는 경영공시 내역이 없습니다.
          </td>
        </tr>
      `;
      return;
    }

    disclosureTbody.innerHTML = list
      .map(
        (d) => `
      <tr>
        <td><span class="disclosure-cat-badge">${d.category}</span></td>
        <td>
          <button type="button" class="disclosure-title-btn" data-disclosure-id="${d.id}">
            ${d.title}
          </button>
        </td>
        <td class="tabular-nums">${d.date}</td>
        <td>
          <button type="button" class="btn-map-ext" data-disclosure-id="${d.id}">
            상세 · 원문
          </button>
        </td>
      </tr>
    `
      )
      .join("");
  }

  document.querySelectorAll("[data-disclosure-cat]").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCategory = pill.getAttribute("data-disclosure-cat");
      document.querySelectorAll("[data-disclosure-cat]").forEach((p) => {
        p.classList.toggle("is-active", p === pill);
      });
      renderDisclosures();
    });
  });

  if (yearSelect) {
    yearSelect.addEventListener("change", () => {
      activeYear = yearSelect.value;
      renderDisclosures();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchText = searchInput.value;
      renderDisclosures();
    });
  }

  if (disclosureTbody && disclosureDialog) {
    disclosureTbody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-disclosure-id]");
      if (!btn) return;
      const id = btn.getAttribute("data-disclosure-id");
      const item = MAIUS_DATA.disclosures.find((d) => d.id === id);
      if (!item) return;

      document.getElementById("disclosureDialogTitle").textContent = item.title;
      document.getElementById("disclosureDialogMeta").textContent = `${item.category} · 등록일 ${item.date}`;
      document.getElementById("disclosureDialogBody").textContent = item.body;
      document.getElementById("disclosureDialogFile").textContent = `첨부파일: ${item.attachment}`;

      const extLink = document.getElementById("disclosureDialogLink");
      if (extLink) {
        extLink.href = item.downloadUrl || item.url;
        extLink.textContent = item.downloadUrl ? "공식 첨부 PDF 다운로드 ↗" : "공식 공시 게시판 바로가기 ↗";
      }
      disclosureDialog.showModal();
    });
  }

  // 9. Consultation Inquiry Form (Demo Preview Handler)
  const inquiryForm = document.getElementById("institutionalInquiryForm");
  const inquiryStatus = document.getElementById("inquiryStatusNote");
  if (inquiryForm && inquiryStatus) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const org = (document.getElementById("inqOrg")?.value || "").trim() || "기관";
      const name = (document.getElementById("inqName")?.value || "").trim() || "담당자";
      inquiryStatus.hidden = false;
      inquiryStatus.textContent = `${org} (${name})님의 상담 요청이 화면에 시연 접수되었습니다. 실제 문의는 공식 이메일(${MAIUS_DATA.company.email}) 또는 대표전화(${MAIUS_DATA.company.tel})로 바로 연결됩니다.`;
    });
  }

  // Render initial dynamic blocks
  renderCredentials();
  renderStrategies();
  renderCapabilityMatrix();
  renderPerspectives();
  renderPhilosophy();
  renderCompanyFactsAndHistory();
  renderDisclosures();

  // 10. Scroll Entry Fallback (only when native view() is unsupported AND no reduced-motion)
  if (
    !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    const revealTargets = document.querySelectorAll(".reveal-on-scroll");
    revealTargets.forEach((el) => el.classList.add("reveal-fallback-hidden"));

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-fallback-hidden");
            entry.target.classList.add("reveal-fallback-visible");
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }
});
