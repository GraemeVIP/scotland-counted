// Apply the saved preference before the first paint. A night choice is only
// valid for the window ending at 5am on the visitor's local clock.
export const THEME_BOOT = `(() => {
  const root = document.documentElement;
  const nightKey = "sc-night-theme";
  let preference, answer, timer;

  function nightEnd(now) {
    const hour = now.getHours();
    if (hour >= 5 && hour < 23) return null;
    const end = new Date(now);
    if (hour >= 23) end.setDate(end.getDate() + 1);
    return end.setHours(5, 0, 0, 0);
  }

  function apply() {
    clearTimeout(timer);
    const now = new Date();
    const end = nightEnd(now);
    const tonight = end !== null && answer === "dark:" + end;
    const dark = preference === "dark" || tonight;
    root.dataset.theme = dark ? "dark" : "light";
    root.toggleAttribute("data-night-offer", end !== null && !dark && answer !== "skip:" + end);

    // Schedule the next local boundary, including nights when the clocks change.
    const next = end ?? new Date(now).setHours(23, 0, 0, 0);
    timer = setTimeout(apply, next - now.getTime());
  }

  function refresh() {
    try {
      preference = localStorage.getItem("theme");
      answer = localStorage.getItem(nightKey);
    } catch {}
    apply();
  }

  window.addEventListener("sc-theme", ({ detail }) => {
    const end = nightEnd(new Date());
    if (detail === "light" || detail === "dark") {
      preference = detail;
      try { localStorage.setItem("theme", detail); } catch {}
    }
    if (end !== null) {
      answer = (detail === "tonight" ? "dark:" : "skip:") + end;
      try { localStorage.setItem(nightKey, answer); } catch {}
    }
    apply();
  });
  window.addEventListener("storage", event => {
    if (event.key === "theme" || event.key === nightKey || event.key === null) refresh();
  });
  window.addEventListener("pageshow", event => { if (event.persisted) refresh(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
  refresh();
})();`;
