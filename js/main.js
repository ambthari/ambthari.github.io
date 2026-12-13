(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const versionEl = document.getElementById("deploy-version");
  const meta = document.querySelector('meta[name="site-version"]');
  const info = window.__SITE_VERSION__;

  if (versionEl && info) {
    const label = `v${info.version}+${info.commit}`;
    versionEl.textContent = label;
    versionEl.title = `Built ${info.builtAt}`;
    if (meta) meta.setAttribute("content", label);
    document.documentElement.dataset.deploy = label;
  }

  // Smooth-scroll enhancement for in-page anchors (respects reduced motion)
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;

      const target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });

      if (history.pushState) {
        history.pushState(null, "", id);
      }
    });
  });
})();
