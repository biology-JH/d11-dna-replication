(() => {
  const root = document.documentElement;
  const storageKey = "d11-progress";
  const themeKey = "d11-theme";

  /* ---------- theme ---------- */
  const themeButton = document.querySelector("[data-theme-toggle]");
  const themeLabel = themeButton?.querySelector(".theme-label");
  const storedTheme = (() => {
    try { return localStorage.getItem(themeKey); } catch { return null; }
  })();
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const initialTheme = storedTheme || (prefersDark ? "dark" : "light");
  root.dataset.theme = initialTheme;

  function syncThemeButton() {
    if (!themeButton) return;
    const dark = root.dataset.theme === "dark";
    themeButton.setAttribute("aria-pressed", String(dark));
    themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    if (themeLabel) themeLabel.textContent = dark ? "Light" : "Theme";
  }
  syncThemeButton();

  themeButton?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem(themeKey, next); } catch { /* storage may be unavailable */ }
    syncThemeButton();
  });

  /* ---------- mobile navigation ---------- */
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("#site-nav");

  function closeNav() {
    if (!header || !navToggle) return;
    header.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  navToggle?.addEventListener("click", () => {
    if (!header) return;
    const open = header.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });

  /* ---------- syllabus progress ---------- */
  const checkboxes = [...document.querySelectorAll("[data-point]")];
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) || "{}") || {};
  } catch {
    saved = {};
  }

  function saveProgress() {
    let state = {};
    try {
      state = JSON.parse(localStorage.getItem(storageKey) || "{}") || {};
    } catch {
      state = {};
    }
    checkboxes.forEach((box) => {
      state[box.dataset.point] = box.checked;
    });
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* ignore */ }
  }

  function paintProgress() {
    const total = checkboxes.length;
    const done = checkboxes.filter((box) => box.checked).length;
    document.querySelectorAll("[data-progress-fill]").forEach((bar) => {
      bar.style.width = total ? `${(done / total) * 100}%` : "0%";
    });
    document.querySelectorAll("[data-progress-label]").forEach((label) => {
      label.textContent = `${done} of ${total} points checked`;
    });
    document.querySelectorAll('[role="progressbar"]').forEach((bar) => {
      bar.setAttribute("aria-valuenow", String(done));
    });
    checkboxes.forEach((box) => {
      box.closest(".point-card")?.classList.toggle("is-done", box.checked);
    });
  }

  checkboxes.forEach((box) => {
    if (saved[box.dataset.point]) box.checked = true;
    box.addEventListener("change", () => {
      saveProgress();
      paintProgress();
    });
  });
  paintProgress();

  document.querySelectorAll("[data-progress-reset]").forEach((button) => {
    button.addEventListener("click", () => {
      checkboxes.forEach((box) => { box.checked = false; });
      try { localStorage.removeItem(storageKey); } catch { /* ignore */ }
      paintProgress();
    });
  });

  /* ---------- reading progress ---------- */
  const readingBar = document.querySelector("[data-reading-progress]");
  function updateReadingProgress() {
    if (!readingBar) return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const amount = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    readingBar.style.width = `${amount}%`;
  }
  updateReadingProgress();
  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress);

  /* ---------- year ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
