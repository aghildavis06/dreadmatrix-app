(function () {
  var KEY = "dm-theme";

  function preferred() {
    try {
      var stored = localStorage.getItem(KEY);
      if (stored === "light" || stored === "dark") return stored;
    } catch (_) {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function apply(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(KEY, theme);
    } catch (_) {}
    document.querySelectorAll("#themeToggle").forEach(function (btn) {
      var dark = theme === "dark";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        dark ? "Switch to light mode" : "Switch to dark mode",
      );
      btn.title = dark ? "Light mode" : "Dark mode";
    });
    window.dispatchEvent(
      new CustomEvent("themechange", { detail: { theme: theme } }),
    );
  }

  function current() {
    return document.documentElement.getAttribute("data-theme") || preferred();
  }

  window.DMTheme = {
    apply: apply,
    toggle: function () {
      apply(current() === "dark" ? "light" : "dark");
    },
    current: current,
  };

  if (!document.documentElement.getAttribute("data-theme")) {
    apply(preferred());
  }

  document.addEventListener("DOMContentLoaded", function () {
    apply(current());
    document.getElementById("themeToggle")?.addEventListener("click", function () {
      window.DMTheme.toggle();
    });
  });
})();
