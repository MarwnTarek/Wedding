const root = document.documentElement;
const themeBtn = document.querySelector(".theme-btn");

function setTheme(theme) {
  root.dataset.theme = theme;
  if (themeBtn) themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
}

const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(localStorage.getItem("theme") || (systemDark ? "dark" : "light"));

themeBtn?.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  const change = () => {
    setTheme(next);
    localStorage.setItem("theme", next);
  };

  // Fallback for browsers without View Transitions
  if (!document.startViewTransition) return change();
  document.startViewTransition(change);
});
