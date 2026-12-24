
/* =====================================
   CYBER STORM - GLOBAL THEME CONTROLLER
===================================== */

(function () {
  function initTheme() {
    const KEY = "cyberstorm_global_theme";

    let savedTheme = "dark";

    try {
      savedTheme = localStorage.getItem(KEY) || "dark";
    } catch (e) {}

    function applyTheme(theme) {
      document.body.setAttribute("data-theme", theme);

      const button = document.getElementById("cyberThemeToggle");

      if (button) {
        button.textContent =
          theme === "dark"
            ? "☀️ الوضع النهاري"
            : "🌙 الوضع الليلي";
      }

      try {
        localStorage.setItem(KEY, theme);
      } catch (e) {}
    }

    if (!document.getElementById("cyberThemeToggle")) {
      const button = document.createElement("button");

      button.id = "cyberThemeToggle";
      button.className = "theme-toggle";
      button.style.position = "fixed";
      button.style.bottom = "20px";
      button.style.left = "15px";
      button.style.zIndex = "9999";

      document.body.appendChild(button);

      button.addEventListener("click", function () {
        const current =
          document.body.getAttribute("data-theme") || "dark";

        applyTheme(current === "dark" ? "light" : "dark");
      });
    }

    applyTheme(savedTheme);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTheme);
  } else {
    initTheme();
  }
})();
