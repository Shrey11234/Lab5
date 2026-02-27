document.addEventListener("DOMContentLoaded", () => {
  // ---------------- THEME (Bootstrap data-bs-theme) ----------------
  const themeButtons = document.querySelectorAll("[data-bs-theme-value]");
  const themeText = document.getElementById("bd-theme-text");

  function getSystemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function setTheme(theme) {
    const finalTheme = theme === "auto" ? getSystemTheme() : theme;
    document.documentElement.setAttribute("data-bs-theme", finalTheme);
    localStorage.setItem("theme", theme); // store actual choice (light/dark/auto)

    // UI state (checkmarks + button label)
    themeButtons.forEach(btn => {
      const active = btn.getAttribute("data-bs-theme-value") === theme;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (themeText) themeText.textContent = `Theme: ${theme}`;
  }

  // Load saved theme (default auto)
  const savedTheme = localStorage.getItem("theme") || "auto";
  setTheme(savedTheme);

  themeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      setTheme(btn.getAttribute("data-bs-theme-value"));
    });
  });

  // If user selected auto, and system theme changes, update automatically
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    const current = localStorage.getItem("theme") || "auto";
    if (current === "auto") setTheme("auto");
  });

  // ---------------- SEARCH + FILTER ----------------
  const searchInput = document.getElementById("searchInput");
  const categoryLinks = document.querySelectorAll(".category-link");
  const animalCards = document.querySelectorAll(".animal");

  // Search filter
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const filter = searchInput.value.toLowerCase();
      animalCards.forEach(animal => {
        const name = animal.querySelector("p").textContent.toLowerCase();
        animal.style.display = name.includes(filter) ? "" : "none"; // keep bootstrap grid
      });
    });
  }

  // Category filter
  categoryLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      categoryLinks.forEach(item => item.classList.remove("active"));
      link.classList.add("active");

      const category = link.getAttribute("data-category");
      animalCards.forEach(animal => {
        const ok = category === "all" || animal.getAttribute("data-category") === category;
        animal.style.display = ok ? "" : "none";
      });
    });
  });
});