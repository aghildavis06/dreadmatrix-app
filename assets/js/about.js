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
                    (decimals ? obj.val.toFixed(decimals) : Math.floor(obj.val)) + suffix;
                },
              });
            },
          });
        });

        const track = document.getElementById("timelineTrack");
        const fill = document.getElementById("tlFill");
        if (track && fill) {
          ScrollTrigger.create({
            trigger: track,
            start: "top 70%",
            end: "bottom 40%",
            scrub: true,
            onUpdate: (self) => {
              fill.style.height = self.progress * 100 + "%";
            },
          });
        }

        (function () {
          const cv = document.getElementById("origin-canvas");
          if (!cv) return;
          const wrap = document.getElementById("originViz");
          const ctx = cv.getContext("2d");
          const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          let W, H, nodes;

          function isDark() {
            return document.documentElement.getAttribute("data-theme") === "dark";
          }

          function palette() {
            if (isDark()) {
              return {
                bg: "#1c2029",
                grid: "rgba(232,160,74,0.08)",
                link: [45, 212, 191],
                gold: "rgba(232,160,74,0.7)",
                teal: "rgba(45,212,191,0.55)",
              };
            }
            return {
              bg: "#f0f2f6",
              grid: "rgba(180,83,9,0.06)",
              link: [15, 118, 110],
              gold: "rgba(180,83,9,0.65)",
              teal: "rgba(15,118,110,0.5)",
            };
          }

          function resize() {
            const r = wrap.getBoundingClientRect();
            W = cv.width = Math.floor(r.width);
            H = cv.height = Math.floor(r.height);
            nodes = Array.from({ length: 28 }, () => ({
              x: Math.random() * W,
              y: Math.random() * H,
              vx: (Math.random() - 0.5) * 0.3,
              vy: (Math.random() - 0.5) * 0.3,
              r: Math.random() * 2.2 + 1,
            }));
          }
          resize();
          window.addEventListener("resize", resize);

          function draw() {
            const p = palette();
            ctx.fillStyle = p.bg;
            ctx.fillRect(0, 0, W, H);
            ctx.strokeStyle = p.grid;
            ctx.lineWidth = 0.5;
            for (let x = 0; x < W; x += 36) {
              ctx.beginPath();
              ctx.moveTo(x, 0);
              ctx.lineTo(x, H);
              ctx.stroke();
            }
            for (let y = 0; y < H; y += 36) {
              ctx.beginPath();
              ctx.moveTo(0, y);
              ctx.lineTo(W, y);
              ctx.stroke();
            }

            nodes.forEach((n) => {
              n.x += n.vx;
              n.y += n.vy;
              if (n.x < 0 || n.x > W) n.vx *= -1;
              if (n.y < 0 || n.y > H) n.vy *= -1;
            });

            for (let i = 0; i < nodes.length; i++) {
              for (let j = i + 1; j < nodes.length; j++) {
                const a = nodes[i],
                  b = nodes[j];
                const d = Math.hypot(a.x - b.x, a.y - b.y);
                if (d < 110) {
                  const [r, g, bl] = p.link;
                  ctx.strokeStyle = `rgba(${r},${g},${bl},${0.2 * (1 - d / 110)})`;
                  ctx.beginPath();
                  ctx.moveTo(a.x, a.y);
                  ctx.lineTo(b.x, b.y);
                  ctx.stroke();
                }
              }
            }

            nodes.forEach((n, i) => {
              ctx.beginPath();
              ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
              ctx.fillStyle = i % 3 === 0 ? p.gold : p.teal;
              ctx.fill();
            });

            if (!reduceMotion) requestAnimationFrame(draw);
          }
          if (!reduceMotion) draw();
          else {
            ctx.fillStyle = palette().bg;
            ctx.fillRect(0, 0, W, H);
          }
        })();

        document.getElementById("navMenu")?.addEventListener("click", () => {
          window.location.href = "index.html#contact";
        });

        window.addEventListener("load", () => ScrollTrigger.refresh());
      })();
