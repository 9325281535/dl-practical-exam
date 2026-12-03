(function () {
  "use strict";

  const data = window.EXAM_DATA;
  if (!data) {
    return;
  }

  const PYTHON_KEYWORDS = new Set([
    "False", "None", "True", "and", "as", "assert", "async", "await",
    "break", "class", "continue", "def", "del", "elif", "else", "except",
    "finally", "for", "from", "global", "if", "import", "in", "is",
    "lambda", "nonlocal", "not", "or", "pass", "raise", "return",
    "try", "while", "with", "yield"
  ]);

  const state = {
    query: "",
    group: "all"
  };

  const els = {
    heroTitle: document.getElementById("heroTitle"),
    heroSubtitle: document.getElementById("heroSubtitle"),
    heroTagline: document.getElementById("heroTagline"),
    cheatGrid: document.getElementById("cheatGrid"),
    filterPills: document.getElementById("filterPills"),
    matchCount: document.getElementById("matchCount"),
    sidebarNav: document.getElementById("sidebarNav"),
    questionsContainer: document.getElementById("questionsContainer"),
    emptyState: document.getElementById("emptyState"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    copyAllBtn: document.getElementById("copyAllBtn"),
    themeToggle: document.getElementById("themeToggle"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    backToTopBtn: document.getElementById("backToTopBtn"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightPythonLine(line) {
    let out = "";
    let i = 0;
    const len = line.length;

    while (i < len) {
      const ch = line[i];

      // Comment until end of line
      if (ch === "#") {
        out += '<span class="tok-comment">' + escapeHtml(line.slice(i)) + "</span>";
        break;
      }

      // Optional f/r/b/u string prefix followed by quote
      if (
        (ch === "f" || ch === "F" || ch === "r" || ch === "R" || ch === "b" || ch === "B") &&
        i + 1 < len &&
        (line[i + 1] === '"' || line[i + 1] === "'")
      ) {
        const quote = line[i + 1];
        let j = i + 2;
        while (j < len) {
          if (line[j] === "\\") {
            j += 2;
            continue;
          }
          if (line[j] === quote) {
            j += 1;
            break;
          }
          j += 1;
        }
        out += '<span class="tok-string">' + escapeHtml(line.slice(i, j)) + "</span>";
        i = j;
        continue;
      }

      // Standard single or double quoted string
      if (ch === '"' || ch === "'") {
        const quote = ch;
        let j = i + 1;
        while (j < len) {
          if (line[j] === "\\") {
            j += 2;
            continue;
          }
          if (line[j] === quote) {
            j += 1;
            break;
          }
          j += 1;
        }
        out += '<span class="tok-string">' + escapeHtml(line.slice(i, j)) + "</span>";
        i = j;
        continue;
      }

      // Numeric literal
      if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
        let j = i + 1;
        while (j < len && /[0-9._eE+-]/.test(line[j])) {
          if ((line[j] === "+" || line[j] === "-") && line[j - 1] !== "e" && line[j - 1] !== "E") {
            break;
          }
          j += 1;
        }
        out += '<span class="tok-number">' + escapeHtml(line.slice(i, j)) + "</span>";
        i = j;
        continue;
      }

      // Identifier / keyword / function call
      if (/[A-Za-z_]/.test(ch)) {
        let j = i + 1;
        while (j < len && /[A-Za-z0-9_]/.test(line[j])) {
          j += 1;
        }
        const word = line.slice(i, j);
        if (PYTHON_KEYWORDS.has(word)) {
          out += '<span class="tok-keyword">' + escapeHtml(word) + "</span>";
        } else if (j < len && line[j] === "(") {
          out += '<span class="tok-func">' + escapeHtml(word) + "</span>";
        } else {
          out += escapeHtml(word);
        }
        i = j;
        continue;
      }

      out += escapeHtml(ch);
      i += 1;
    }

    return out || " ";
  }

  function renderCodeTable(code) {
    const lines = code.split("\n");
    const rows = lines
      .map((line, idx) => {
        const num = idx + 1;
        return (
          '<tr class="code-row">' +
          `<td class="line-num" aria-hidden="true">${num}</td>` +
          `<td class="line-code">${highlightPythonLine(line)}</td>` +
          "</tr>"
        );
      })
      .join("");

    return `<table class="code-table"><tbody>${rows}</tbody></table>`;
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2200);
  }

  async function copyText(text, btn, defaultLabel, toastMsg) {
    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (_err) {
        copied = false;
      }
    }

    if (!copied) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand("copy");
      } catch (_err) {
        copied = false;
      }
      document.body.removeChild(ta);
    }

    if (copied) {
      if (btn) {
        btn.textContent = "Copied!";
        btn.classList.add("btn-copy-success");
        setTimeout(() => {
          btn.textContent = defaultLabel;
          btn.classList.remove("btn-copy-success");
        }, 1800);
      }
      showToast(toastMsg || "Copied to clipboard");
    } else {
      showToast("Copy failed — please select and copy manually");
    }
  }

  function renderHeroAndCheatSheet() {
    els.heroTitle.textContent = data.title;
    els.heroSubtitle.textContent = data.subtitle;
    els.heroTagline.textContent = data.tagline;

    els.cheatGrid.innerHTML = data.groups
      .map(
        (g) => `
        <button type="button" class="cheat-card" data-group="${g.id}">
          <h3>${escapeHtml(g.name)}</h3>
          <p>${escapeHtml(g.summary)}</p>
        </button>`
      )
      .join("");

    const counts = { all: data.questions.length };
    data.groups.forEach((g) => {
      counts[g.id] = data.questions.filter((q) => q.group === g.id).length;
    });

    const pills = [
      { id: "all", label: `All (${counts.all})` },
      ...data.groups.map((g) => ({
        id: g.id,
        label: `${g.shortName} (${counts[g.id]})`
      }))
    ];

    els.filterPills.innerHTML = pills
      .map(
        (p) =>
          `<button type="button" class="pill${p.id === "all" ? " active" : ""}" data-group="${p.id}">${escapeHtml(p.label)}</button>`
      )
      .join("");
  }

  function renderSidebar() {
    const links = [
      `<a class="nav-link" href="#cheatsheet"><span class="nav-q">TOP</span><span class="nav-title">Cheat-Sheet</span></a>`,
      ...data.questions.map(
        (q) =>
          `<a class="nav-link" href="#${q.id.toLowerCase()}" data-qid="${q.id}">` +
          `<span class="nav-q">${q.id}</span>` +
          `<span class="nav-title">${escapeHtml(q.title)}</span>` +
          "</a>"
      )
    ];
    els.sidebarNav.innerHTML = links.join("");
  }

  function renderQuestions() {
    els.questionsContainer.innerHTML = data.questions
      .map((q) => {
        const lineCount = q.code.split("\n").length;
        return `
        <article id="${q.id.toLowerCase()}" class="question-card" data-qid="${q.id}" data-group="${q.group}">
          <div class="q-header">
            <div class="q-title-wrap">
              <span class="q-badge">Q ${String(q.number).padStart(2, "0")}</span>
              <h2 class="q-title">${escapeHtml(q.title)}</h2>
              <span class="q-group-tag">${escapeHtml(q.groupLabel)}</span>
            </div>
            <div class="q-actions">
              <button type="button" class="btn btn-primary copy-code-btn" data-qid="${q.id}">
                Copy Code
              </button>
              <button type="button" class="btn btn-ghost copy-full-btn" data-qid="${q.id}">
                Copy Q+Code
              </button>
            </div>
          </div>

          <div class="problem-box">
            <strong>Problem:</strong> ${escapeHtml(q.problem)}
          </div>

          <div class="tip-box">
            <strong>Exam Tip:</strong> ${escapeHtml(q.tip)}
          </div>

          <div class="code-frame">
            <div class="code-toolbar">
              <span>Python • ${lineCount} lines</span>
              <span>Page ${q.number + 1} of 16</span>
            </div>
            <div class="code-scroll">
              ${renderCodeTable(q.code)}
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function applyFilters() {
    const qLower = state.query.trim().toLowerCase();
    let visibleCount = 0;

    data.questions.forEach((item) => {
      const card = document.getElementById(item.id.toLowerCase());
      const navLink = els.sidebarNav.querySelector(`[data-qid="${item.id}"]`);
      const groupMatch = state.group === "all" || item.group === state.group;
      const textMatch =
        !qLower ||
        item.id.toLowerCase().includes(qLower) ||
        item.title.toLowerCase().includes(qLower) ||
        item.problem.toLowerCase().includes(qLower) ||
        item.tip.toLowerCase().includes(qLower) ||
        item.code.toLowerCase().includes(qLower);

      const show = groupMatch && textMatch;
      card.hidden = !show;
      if (navLink) {
        navLink.classList.toggle("is-hidden", !show);
      }
      if (show) {
        visibleCount += 1;
      }
    });

    els.matchCount.textContent = `Showing ${visibleCount} of ${data.questions.length} questions`;
    els.emptyState.hidden = visibleCount > 0;
    els.clearSearchBtn.hidden = state.query.length === 0;

    els.filterPills.querySelectorAll(".pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.group === state.group);
    });

    els.cheatGrid.querySelectorAll(".cheat-card").forEach((card) => {
      card.classList.toggle("active-group", card.dataset.group === state.group);
    });
  }

  function setupScrollSpy() {
    const cards = document.querySelectorAll(".question-card, #cheatsheet");
    const navLinks = Array.from(els.sidebarNav.querySelectorAll(".nav-link"));

    if (!("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetHref = "#" + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === targetHref);
            });
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.01 }
    );

    cards.forEach((c) => observer.observe(c));
  }

  function initTheme() {
    const saved = localStorage.getItem("dl_exam_theme");
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    els.themeToggle.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    localStorage.setItem("dl_exam_theme", theme);
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      applyFilters();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      state.query = "";
      els.searchInput.value = "";
      applyFilters();
      els.searchInput.focus();
    });

    els.filterPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      state.group = btn.dataset.group;
      applyFilters();
    });

    els.cheatGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".cheat-card");
      if (!card) return;
      const clickedGroup = card.dataset.group;
      state.group = state.group === clickedGroup ? "all" : clickedGroup;
      applyFilters();
      els.filterPills.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    els.resetFiltersBtn.addEventListener("click", () => {
      state.query = "";
      state.group = "all";
      els.searchInput.value = "";
      applyFilters();
    });

    els.questionsContainer.addEventListener("click", (e) => {
      const copyCodeBtn = e.target.closest(".copy-code-btn");
      if (copyCodeBtn) {
        const q = data.questions.find((item) => item.id === copyCodeBtn.dataset.qid);
        if (q) {
          copyText(q.code, copyCodeBtn, "Copy Code", `${q.id} code copied!`);
        }
        return;
      }

      const copyFullBtn = e.target.closest(".copy-full-btn");
      if (copyFullBtn) {
        const q = data.questions.find((item) => item.id === copyFullBtn.dataset.qid);
        if (q) {
          const fullText = `${q.id}: ${q.title}\nProblem: ${q.problem}\nExam Tip: ${q.tip}\n\n${q.code}`;
          copyText(fullText, copyFullBtn, "Copy Q+Code", `${q.id} question & code copied!`);
        }
      }
    });

    els.copyAllBtn.addEventListener("click", () => {
      const bundle = data.questions
        .map(
          (q) =>
            `# ==========================================\n` +
            `# ${q.id}: ${q.title}\n` +
            `# Problem: ${q.problem}\n` +
            `# Exam Tip: ${q.tip}\n` +
            `# ==========================================\n` +
            q.code
        )
        .join("\n\n\n");
      copyText(bundle, els.copyAllBtn, "Copy All (15)", "All 15 Python solutions copied!");
    });

    els.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    window.addEventListener("scroll", () => {
      els.backToTopBtn.hidden = window.scrollY < 450;
    });

    els.backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  initTheme();
  renderHeroAndCheatSheet();
  renderSidebar();
  renderQuestions();
  applyFilters();
  setupScrollSpy();
  bindEvents();
})();
