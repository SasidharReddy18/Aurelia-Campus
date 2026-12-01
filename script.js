const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const toggleLabel = themeToggle.querySelector(".toggle-label");
const toggleIcon = themeToggle.querySelector(".toggle-icon");

function applyTheme(theme) {
  root.dataset.theme = theme;
  const darkEnabled = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(darkEnabled));
  themeToggle.setAttribute(
    "aria-label",
    darkEnabled ? "Switch to light mode" : "Switch to dark mode"
  );
  toggleLabel.textContent = darkEnabled ? "Light mode" : "Dark mode";
  toggleIcon.textContent = darkEnabled ? "☼" : "◐";
  try {
    localStorage.setItem("aurelia-theme", theme);
  } catch (error) {
    // Theme still works when browser storage is unavailable.
  }
}

let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("aurelia-theme") || "light";
} catch (error) {
  savedTheme = "light";
}
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});
