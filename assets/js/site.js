(function () {
  const menuButton = document.getElementById("navMenu");
  const navLinks = document.getElementById("siteNavLinks");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    navLinks.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        navLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        navLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");
      }
    });
  }

  const contactForm = document.getElementById("pageContactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const company = String(data.get("company") || "").trim();
      const message = String(data.get("message") || "").trim();
      const body = [
        "Name: " + name,
        "Email: " + email,
        company ? "Company: " + company : "",
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n");

      window.location.href =
        "mailto:info@dreadmatrix.com?subject=" +
        encodeURIComponent("Project inquiry — " + (company || name)) +
        "&body=" +
        encodeURIComponent(body);
    });
  }
})();
