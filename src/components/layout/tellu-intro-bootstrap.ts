// The parser runs this before public content can paint. The watchdog does not depend on hydration.
const MINIMUM_BRAND_MS = 1040;
const REVEAL_MS = 400;
const WATCHDOG_MS = 2500;

export const telluIntroBootstrap = `(() => {
  const path = location.pathname.replace(/\\/$/, "");
  if (/^\\/(?:admin|api)(?:\\/|$)/.test(path) ||
      path === "/privacy-policy" || path === "/data-deletion" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      performance.getEntriesByType("navigation")[0]?.type === "back_forward") return;

  const key = "tellu_brand_preloaded";
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    return;
  }

  const root = document.documentElement;
  let content;
  const lockContent = () => {
    content = document.getElementById("tellu-intro-content");
    if (!content) return;
    content.inert = true;
    observer.disconnect();
  };
  const observer = new MutationObserver(lockContent);
  observer.observe(root, { childList: true, subtree: true });
  lockContent();

  const finish = () => {
    clearTimeout(watchdog);
    clearTimeout(dismissal);
    clearTimeout(brand);
    observer.disconnect();
    if (content) content.inert = false;
    delete root.dataset.telluIntro;
    document.removeEventListener("tellu:intro-ready", ready);
    window.removeEventListener("pagehide", hide);
    document.dispatchEvent(new Event("tellu:intro-finished"));
  };
  let dismissal, brand;
  const hide = () => finish();
  const reveal = () => {
    const remaining = ${WATCHDOG_MS} - (performance.now() - start);
    if (remaining <= 0) return finish();
    if (remaining >= ${REVEAL_MS}) {
      root.dataset.telluIntro = "leaving";
      dismissal = setTimeout(finish, ${REVEAL_MS});
    }
  };
  const ready = () => {
    const delay = start + ${MINIMUM_BRAND_MS} - performance.now();
    if (delay > 0) brand = setTimeout(reveal, delay);
    else reveal();
  };
  const start = performance.mark("tellu-intro-start").startTime;
  const watchdog = setTimeout(finish, ${WATCHDOG_MS});
  document.addEventListener("tellu:intro-ready", ready, { once: true });
  window.addEventListener("pagehide", hide, { once: true });
  root.dataset.telluIntro = "loading";
})();`;
