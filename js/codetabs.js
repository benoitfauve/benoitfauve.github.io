// Language switch above code blocks (layouts/shortcodes/codetabs.html).
// All the switches on a page move together, and the choice is remembered.
(() => {
  const KEY = "code-lang";
  const groups = [...document.querySelectorAll(".codetabs")];

  const select = (lang) => {
    for (const group of groups) {
      const tabs = [...group.querySelectorAll("[role=tab]")];
      if (!tabs.some((tab) => tab.dataset.lang === lang)) continue;
      for (const tab of tabs) {
        const on = tab.dataset.lang === lang;
        tab.setAttribute("aria-selected", on);
        tab.tabIndex = on ? 0 : -1;
      }
      for (const panel of group.querySelectorAll("[role=tabpanel]")) panel.hidden = panel.dataset.lang !== lang;
    }
  };

  const choose = (tab) => {
    const before = tab.getBoundingClientRect().top;
    select(tab.dataset.lang);
    // Blocks higher up may have changed height: keep the clicked switch where it was.
    window.scrollBy({ top: tab.getBoundingClientRect().top - before, behavior: "instant" });
    try {
      localStorage.setItem(KEY, tab.dataset.lang);
    } catch {} // storage can be blocked: the switch still works
  };

  for (const group of groups) {
    const bar = group.querySelector("[role=tablist]");
    bar.hidden = false;
    bar.addEventListener("click", (e) => {
      const tab = e.target.closest("[role=tab]");
      if (tab) choose(tab);
    });
    bar.addEventListener("keydown", (e) => {
      const tabs = [...bar.children];
      const i = tabs.indexOf(document.activeElement);
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (i < 0 || to === undefined) return;
      e.preventDefault();
      const tab = tabs[(to + tabs.length) % tabs.length];
      choose(tab);
      tab.focus({ preventScroll: true });
    });
  }

  try {
    const saved = localStorage.getItem(KEY);
    if (saved) select(saved);
  } catch {}
})();
