// =============================================================
// TenderWatch AI — Display, Countdown & Search Logic
// -------------------------------------------------------------
// This file reads the TENDERS list from tenders.js and builds:
//   1. The scrolling top ticker bar
//   2. The 3 selectable hero dossier cards
//   3. The hero "Open" counter
//   4. The searchable, filterable Sample Data Desk table
// =============================================================

(function () {
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const DAY_MS = 24 * 60 * 60 * 1000;

  // Escape text before inserting it into HTML (keeps the page safe)
  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Convert "YYYY-MM-DD" into a local midnight Date object
  function parseLocalDate(dateStr) {
    if (!dateStr) return null;
    const parts = dateStr.split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  // Format "2027-01-07" as "07 Jan 2027"
  function formatDate(dateStr) {
    const d = parseLocalDate(dateStr);
    if (!d) return "See Notice";
    const day = String(d.getDate()).padStart(2, "0");
    return `${day} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  }

  // Calculate "days left", "Closes today", or "Closed" automatically
  function getStatus(tender) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const close = parseLocalDate(tender.closingDate);

    if (!close) {
      return {
        isOpen: true,
        state: "open",
        pillText: "CHECK NOTICE",
        shortText: "Check portal",
        stampTop: "SAMPLE",
        stampMain: "OPEN",
        barPct: 50
      };
    }

    const daysLeft = Math.round((close - today) / DAY_MS);

    if (daysLeft < 0) {
      return {
        isOpen: false,
        state: "closed",
        pillText: "CLOSED",
        shortText: "Closed",
        stampTop: "ENDED",
        stampMain: "CLOSED",
        barPct: 0
      };
    }

    // Calculate how much of the bidding window is still left for the progress bar
    const pub = parseLocalDate(tender.published);
    let barPct = Math.min(100, Math.max(8, Math.round((daysLeft / 20) * 100)));
    if (pub && close > pub) {
      const totalDays = Math.round((close - pub) / DAY_MS);
      barPct = Math.min(100, Math.max(6, Math.round((daysLeft / totalDays) * 100)));
    }

    if (daysLeft === 0) {
      return {
        isOpen: true,
        state: "today",
        pillText: "CLOSES TODAY",
        shortText: "Closes today",
        stampTop: "TODAY",
        stampMain: "OPEN",
        barPct: 6
      };
    }

    if (daysLeft === 1) {
      return {
        isOpen: true,
        state: "soon",
        pillText: "1 DAY LEFT",
        shortText: "1 day left",
        stampTop: "SOON",
        stampMain: "OPEN",
        barPct
      };
    }

    const isSoon = daysLeft <= 7;
    return {
      isOpen: true,
      state: isSoon ? "soon" : "open",
      pillText: `${daysLeft} DAYS LEFT`,
      shortText: `${daysLeft} days left`,
      stampTop: isSoon ? "SOON" : "CPPP",
      stampMain: "OPEN",
      barPct
    };
  }

  // Color helpers so each category keeps the same editorial look
  function getCategoryClass(category) {
    if (category === "energy") return { tab: "tab-energy-card", stamp: "", fill: "" };
    if (category === "works") return { tab: "tab-works-card", stamp: "stamp-coral", fill: "fill-c2" };
    return { tab: "tab-tech-card", stamp: "stamp-cobalt", fill: "fill-c3" };
  }

  // 1. Build the scrolling top ticker (duplicated once for seamless loop)
  function renderTicker() {
    const track = document.getElementById("ticker-track");
    if (!track) return;

    const itemsHtml = TENDERS.map((t) => {
      const status = getStatus(t);
      const statusClass = status.isOpen ? "ticker-status-open" : "ticker-status-closed";
      return `
        <span class="ticker-item">
          <b>${escapeHtml(t.id)}</b>
          ${escapeHtml(t.shortTitle)} (${escapeHtml(t.shortOrg)}) &middot;
          <em class="${statusClass}">${status.isOpen ? `Closes ${formatDate(t.closingDate)}` : "Closed"}</em>
        </span>
        <span class="ticker-sep">&bull;</span>
      `;
    }).join("");

    const group = `<div class="ticker-group"><span class="ticker-badge">SAMPLE DATA</span>${itemsHtml}</div>`;
    const groupCopy = `<div class="ticker-group" aria-hidden="true"><span class="ticker-badge">SAMPLE DATA</span>${itemsHtml}</div>`;
    track.innerHTML = group + groupCopy;
  }

  // 2. Update the hero "Open" counter
  function renderOpenCounter() {
    const el = document.getElementById("open-count");
    if (!el) return;
    const openCount = TENDERS.filter((t) => getStatus(t).isOpen).length;
    el.textContent = openCount === 0 ? "0 Open" : `${openCount} Open`;
  }

  // 3. Build the 3 selectable hero dossier cards
  function renderDossierCards() {
    const pillsEl = document.getElementById("deck-pills");
    const stackEl = document.getElementById("dossier-stack");
    if (!pillsEl || !stackEl) return;

    const featured = TENDERS.filter((t) => t.featured).slice(0, 3);

    pillsEl.innerHTML = featured.map((t, index) => {
      const num = index + 1;
      return `<label for="card-${num}" class="deck-pill pill-${num}">${escapeHtml(t.shortLabel)}</label>`;
    }).join("");

    stackEl.innerHTML = featured.map((t, index) => {
      const num = index + 1;
      const status = getStatus(t);
      const catStyle = getCategoryClass(t.category);
      const stampClass = status.isOpen ? catStyle.stamp : "stamp-closed";
      const dueClass = status.isOpen ? (status.state === "soon" || status.state === "today" ? "due-pill due-soon" : "due-pill") : "due-pill due-closed";
      const fillClass = status.isOpen ? catStyle.fill : "fill-closed";

      return `
        <label for="card-${num}" class="sheet sheet-c${num}">
          <div class="sheet-head-row">
            <span class="sheet-tab ${catStyle.tab} mono">0${num} &middot; ${escapeHtml(t.category.toUpperCase())}</span>
            <span class="${dueClass} mono">${escapeHtml(status.pillText)}</span>
          </div>

          <div class="sheet-top mono">
            <span>${escapeHtml(t.id)}</span>
            <span>SAMPLE DATA</span>
          </div>

          <h2 class="sheet-title">${escapeHtml(t.shortTitle)}</h2>
          <p class="sheet-org">${escapeHtml(t.org)}</p>

          <div class="stamp ${stampClass}" aria-label="Status ${escapeHtml(status.stampMain)}">
            <span class="stamp-label">${escapeHtml(status.stampTop)}</span>
            <span class="stamp-score">${escapeHtml(status.stampMain)}</span>
          </div>

          <div class="meter-row">
            <div class="meter-head mono">
              <span>${status.isOpen ? "Bidding Window Open" : "Bidding Window Ended"}</span>
              <span>${status.isOpen ? `Closes ${formatDate(t.closingDate)}` : `Closed ${formatDate(t.closingDate)}`}</span>
            </div>
            <div class="meter-track">
              <div class="meter-fill ${fillClass}" style="--fill: ${status.barPct}%;"></div>
            </div>
          </div>

          <dl class="sheet-meta mono">
            <div>
              <dt>Ref No.</dt>
              <dd>${escapeHtml(t.shortRef)}</dd>
            </div>
            <div>
              <dt>Published</dt>
              <dd>${t.published ? formatDate(t.published) : "See Notice"}</dd>
            </div>
            <div>
              <dt>Closing Time</dt>
              <dd>${escapeHtml(t.closingTime)}</dd>
            </div>
          </dl>
        </label>
      `;
    }).join("");
  }

  // 4. Category tab counts + Search & Filter for the Sample Data Desk
  let activeCategory = "all";
  let searchQuery = "";

  function updateTabCounts() {
    const counts = { all: TENDERS.length, energy: 0, works: 0, tech: 0 };
    TENDERS.forEach((t) => {
      if (counts[t.category] !== undefined) counts[t.category] += 1;
    });

    const map = {
      all: `All (${counts.all})`,
      energy: `Energy (${counts.energy})`,
      works: `Works (${counts.works})`,
      tech: `Tech (${counts.tech})`
    };

    Object.keys(map).forEach((key) => {
      const btn = document.querySelector(`[data-filter="${key}"]`);
      if (btn) btn.textContent = map[key];
    });
  }

  function renderTable() {
    const listEl = document.getElementById("feed-list");
    const statusEl = document.getElementById("result-count");
    const clearBtn = document.getElementById("clear-search");
    if (!listEl) return;

    const query = searchQuery.trim().toLowerCase();

    if (clearBtn) {
      clearBtn.hidden = query.length === 0;
    }

    const filtered = TENDERS.filter((t) => {
      const matchesCat = activeCategory === "all" || t.category === activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;

      const searchable = [t.id, t.title, t.shortTitle, t.org, t.shortOrg, t.ref, t.category]
        .join(" ")
        .toLowerCase();
      return searchable.includes(query);
    });

    if (statusEl) {
      statusEl.textContent = `Showing ${filtered.length} of ${TENDERS.length} sample tenders`;
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="feed-empty">
          <p class="mono">No tenders match &ldquo;${escapeHtml(searchQuery)}&rdquo;.</p>
          <button type="button" class="btn btn-outline btn-sm" id="empty-clear-btn">Clear Search</button>
        </div>
      `;
      const emptyBtn = document.getElementById("empty-clear-btn");
      if (emptyBtn) {
        emptyBtn.addEventListener("click", clearSearch);
      }
      return;
    }

    listEl.innerHTML = filtered.map((t) => {
      const status = getStatus(t);
      const badgeClass = `row-status status-${status.state} mono`;
      const pubText = t.published ? ` &middot; Published ${formatDate(t.published)}` : "";

      return `
        <div class="feed-row" data-cat="${escapeHtml(t.category)}">
          <span class="mono row-id">${escapeHtml(t.id)}</span>
          <div class="row-main">
            <strong>${escapeHtml(t.title)}</strong>
            <span>${escapeHtml(t.org)} &middot; Ref: ${escapeHtml(t.ref)}${pubText}</span>
          </div>
          <span class="row-cat cat-${escapeHtml(t.category)} mono">${escapeHtml(t.category.toUpperCase())}</span>
          <div class="row-date-wrap">
            <span class="row-date mono ${status.isOpen ? "" : "date-closed"}">${formatDate(t.closingDate)}</span>
            <span class="${badgeClass}">${escapeHtml(status.shortText)}</span>
          </div>
          <a class="row-link mono" href="${escapeHtml(t.portalUrl)}" target="_blank" rel="noopener noreferrer">Open &nearr;</a>
        </div>
      `;
    }).join("");
  }

  function clearSearch() {
    const input = document.getElementById("tender-search");
    if (input) {
      input.value = "";
      input.focus();
    }
    searchQuery = "";
    renderTable();
  }

  function wireControls() {
    const tabButtons = document.querySelectorAll(".js-filter-btn");
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.filter || "all";
        tabButtons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle("is-active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });
        renderTable();
      });
    });

    const searchInput = document.getElementById("tender-search");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        renderTable();
      });
    }

    const clearBtn = document.getElementById("clear-search");
    if (clearBtn) {
      clearBtn.addEventListener("click", clearSearch);
    }
  }

  // Run everything when the page finishes loading
  renderTicker();
  renderOpenCounter();
  renderDossierCards();
  updateTabCounts();
  renderTable();
  wireControls();
})();
