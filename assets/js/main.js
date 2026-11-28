document.addEventListener("DOMContentLoaded", () => {
  // 1. Native <dialog> light-dismiss fallback for browsers without closedby="any" (e.g. Safari)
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
  const mobileNavDialog = document.getElementById("mobileNavDialog");

  [fraudDialog, disclosureDialog, mobileNavDialog].forEach(attachDialogLightDismissFallback);

  // 2. Fraud Warning Modal ("오늘 하루 보지 않기")
  const SNOOZE_KEY = "maius_fraud_notice_snooze_until";
  const snoozeCheckbox = document.getElementById("fraudSnoozeCheckbox");

  function openFraudModal() {
    if (!fraudDialog) return;
    if (snoozeCheckbox) snoozeCheckbox.checked = false;
    fraudDialog.showModal();
  }

  if (fraudDialog) {
    const snoozeUntil = Number(localStorage.getItem(SNOOZE_KEY) || "0");
    if (!snoozeUntil || Date.now() > snoozeUntil) {
      openFraudModal();
    }

    fraudDialog.addEventListener("close", () => {
      if (snoozeCheckbox && snoozeCheckbox.checked) {
        const oneDayMs = 24 * 60 * 60 * 1000;
        localStorage.setItem(SNOOZE_KEY, String(Date.now() + oneDayMs));
      }
    });
  }

  document.querySelectorAll("[data-open-fraud]").forEach((btn) => {
    btn.addEventListener("click", () => openFraudModal());
  });

  // 3. Mobile Drawer Navigation
  const btnOpenMobileNav = document.getElementById("btnOpenMobileNav");
  if (btnOpenMobileNav && mobileNavDialog) {
    btnOpenMobileNav.addEventListener("click", () => {
      mobileNavDialog.showModal();
    });
    mobileNavDialog.querySelectorAll("a[href^='#'], [data-open-fraud]").forEach((el) => {
      el.addEventListener("click", () => {
        mobileNavDialog.close();
      });
    });
  }

  // 4. Cinematic Hero Ambient-Motion Reel
  const heroReel = document.getElementById("heroReel");
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const reelDots = Array.from(document.querySelectorAll(".reel-dot"));
  const reelToggleBtn = document.getElementById("btnReelToggle");
  let activeSlideIdx = 0;
  let reelPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let reelTimer = null;

  function setHeroSlide(idx) {
    activeSlideIdx = idx % heroSlides.length;
    heroSlides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === activeSlideIdx);
    });
    reelDots.forEach((dot, i) => {
      const active = i === activeSlideIdx;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-pressed", active ? "true" : "false");
    });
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
      }, 7000);
    }
  }

  reelDots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      setHeroSlide(i);
    });
  });

  if (reelToggleBtn) {
    reelToggleBtn.addEventListener("click", () => {
      reelPaused = !reelPaused;
      updateReelPlayState();
    });
  }
  updateReelPlayState();

  // 5. Render Strategies, Philosophy, Org Chart, Company Facts & History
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

  function renderPhilosophy() {
    const stack = document.getElementById("pillarsStack");
    if (stack && MAIUS_DATA.principles) {
      stack.innerHTML = MAIUS_DATA.principles
        .map(
          (p) => `
        <article class="pillar-card reveal-on-scroll">
          <div class="pillar-num tabular-nums">${p.num}</div>
          <div>
            <h3>${p.title}</h3>
            <p>${p.detail}</p>
          </div>
        </article>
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

  // Interactive Org-Division cross-highlight
  document.querySelectorAll("[data-jump-division]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-jump-division");
      document.querySelectorAll("[data-division-card]").forEach((card) => {
        card.classList.toggle("is-highlighted", card.dataset.divisionCard === targetId);
      });
      const strategiesSection = document.getElementById("strategies");
      if (strategiesSection) {
        strategiesSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // 6. Disclosure Center (경영공시 / 펀드공시)
  let activeDisclosureTab = "management";
  let activeCategory = "전체";
  let activeYear = "all";
  let searchText = "";

  const managementPanel = document.getElementById("managementPanel");
  const fundPanel = document.getElementById("fundPanel");
  const disclosureTbody = document.getElementById("disclosureTbody");
  const disclosureCountText = document.getElementById("disclosureCountText");
  const yearSelect = document.getElementById("disclosureYearSelect");
  const searchInput = document.getElementById("disclosureSearchInput");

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

  document.querySelectorAll("[data-disclosure-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      activeDisclosureTab = tabBtn.getAttribute("data-disclosure-tab");
      document.querySelectorAll("[data-disclosure-tab]").forEach((b) => {
        const isCurrent = b === tabBtn;
        b.classList.toggle("is-active", isCurrent);
        b.setAttribute("aria-selected", isCurrent ? "true" : "false");
      });
      if (managementPanel) managementPanel.hidden = activeDisclosureTab !== "management";
      if (fundPanel) fundPanel.hidden = activeDisclosureTab !== "fund";
    });
  });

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

  // 7. Consultation Inquiry Form (Demo Preview Handler)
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
  renderStrategies();
  renderPhilosophy();
  renderCompanyFactsAndHistory();
  renderDisclosures();

  // 8. Scroll Entry Fallback (Modern Web Guidance: only when native view() is unsupported AND no reduced-motion)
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
      { threshold: 0.12 }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }
});
