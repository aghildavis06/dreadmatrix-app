(function () {
        gsap.registerPlugin(ScrollTrigger);

        gsap.utils.toArray(".reveal").forEach((el) => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
          });
        });

        document.querySelectorAll(".counter").forEach((el) => {
          const target = parseFloat(el.dataset.target);
          const decimals = parseInt(el.dataset.decimals || "0", 10);
          const suffix = el.dataset.suffix || "";
          const obj = { val: 0 };
          ScrollTrigger.create({
            trigger: el,
            start: "top 85%",
            once: true,
            onEnter: () => {
              gsap.to(obj, {
                val: target,
                duration: 1.6,
                ease: "power2.out",
                onUpdate: () => {
                  el.textContent =
                    (decimals ? obj.val.toFixed(decimals) : Math.floor(obj.val).toLocaleString()) +
                    suffix;
                },
              });
            },
          });
        });

        const filters = document.querySelectorAll(".work-filter");
        const cards = document.querySelectorAll(".project-card");
        filters.forEach((btn) => {
          btn.addEventListener("click", () => {
            const f = btn.dataset.filter;
            filters.forEach((b) => b.classList.toggle("is-active", b === btn));
            cards.forEach((card) => {
              const cats = (card.dataset.cats || "").split(/\s+/);
              const show = f === "all" || cats.includes(f);
              card.classList.toggle("is-hidden", !show);
            });
            ScrollTrigger.refresh();
          });
        });

        document.getElementById("contactForm")?.addEventListener("submit", (e) => {
          e.preventDefault();
          const name = document.getElementById("name").value.trim();
          const email = document.getElementById("email").value.trim();
          const company = document.getElementById("company").value.trim();
          const message = document.getElementById("message").value.trim();
          const msg = document.getElementById("contactMsg");
          if (!email.includes("@")) {
            msg.textContent = "Please enter a valid work email.";
            msg.classList.add("text-red-600");
            return;
          }
          msg.classList.remove("text-red-600");
          msg.textContent = "Opening your email client…";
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

        document.getElementById("navMenu")?.addEventListener("click", () => {
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        });

        window.addEventListener("load", () => ScrollTrigger.refresh());
      })();
