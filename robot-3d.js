/**
 * Dual interactive 3D AI robots — left + right rails.
 * Works with a scroll container (#stage) or window scroll (About).
 */
(function () {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

  const left = document.getElementById("robotLeft3d");
  const right = document.getElementById("robotRight3d");
  if (!left || !right) return;

  const stage = document.getElementById("stage");
  let mx = 0.5;
  let my = 0.5;
  let targetMx = 0.5;
  let targetMy = 0.5;
  let progress = 0;

  function scrollProgress() {
    if (stage) {
      const max = stage.scrollHeight - stage.clientHeight;
      return max > 0 ? stage.scrollTop / max : 0;
    }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? window.scrollY / max : 0;
  }

  function apply() {
    progress += (scrollProgress() - progress) * 0.08;
    mx += (targetMx - mx) * 0.08;
    my += (targetMy - my) * 0.08;

    const sceneBoost = Number(document.body.dataset.scene || 0);
    const wave = progress * Math.PI * 2;
    const mouseYaw = (mx - 0.5) * (reduceMotion ? 0 : 28);
    const mousePitch = (0.5 - my) * (reduceMotion ? 0 : 14);

    const leftY = Math.sin(wave) * 36 + Math.sin(progress * 8) * 6;
    const rightY = Math.cos(wave) * 36 + Math.cos(progress * 8) * 6;
    const leftScale = 0.88 + Math.sin(progress * Math.PI + sceneBoost) * 0.08;
    const rightScale = 0.88 + Math.cos(progress * Math.PI + sceneBoost) * 0.08;
    const leftYaw = 18 + mouseYaw + Math.sin(wave) * 12;
    const rightYaw = -18 + mouseYaw + Math.cos(wave) * 12;
    const leftZ = Math.cos(wave) * 40;
    const rightZ = Math.sin(wave) * 40;

    left.style.transform =
      "translate3d(0," +
      leftY +
      "px," +
      leftZ +
      "px) rotateX(" +
      mousePitch +
      "deg) rotateY(" +
      leftYaw +
      "deg) scale(" +
      leftScale +
      ")";

    right.style.transform =
      "translate3d(0," +
      rightY +
      "px," +
      rightZ +
      "px) rotateX(" +
      mousePitch +
      "deg) rotateY(" +
      rightYaw +
      "deg) scale(" +
      rightScale +
      ")";

    requestAnimationFrame(apply);
  }

  if (!coarsePointer) {
    document.addEventListener(
      "mousemove",
      (e) => {
        targetMx = e.clientX / window.innerWidth;
        targetMy = e.clientY / window.innerHeight;
      },
      { passive: true },
    );
  }

  if (stage) {
    stage.addEventListener("scroll", () => {}, { passive: true });
  } else {
    window.addEventListener("scroll", () => {}, { passive: true });
  }

  requestAnimationFrame(apply);
})();
