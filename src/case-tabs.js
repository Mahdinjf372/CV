(() => {
  const tabsets = document.querySelectorAll("[data-case-tabs]");

  tabsets.forEach((tabset) => {
    const tablist = tabset.querySelector("[data-tablist]");
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll("[data-tab]"));
    const panels = Array.from(tabset.querySelectorAll("[data-panel]"));
    const panelsByName = new Map(
      panels.map((panel) => [panel.dataset.panel, panel])
    );

    if (
      tabs.length < 2 ||
      tabs.length !== panels.length ||
      tabs.some((tab) => !panelsByName.has(tab.dataset.tab))
    ) {
      return;
    }

    const orderedPanels = tabs.map((tab) => panelsByName.get(tab.dataset.tab));
    if (new Set(orderedPanels).size !== tabs.length) return;

    tablist.setAttribute("role", "tablist");
    tablist.setAttribute("aria-orientation", "horizontal");

    tabs.forEach((tab, index) => {
      const panel = orderedPanels[index];
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      panel.setAttribute("tabindex", "0");
    });

    const activateTab = (selectedIndex, moveFocus = false) => {
      tabs.forEach((tab, index) => {
        const selected = index === selectedIndex;
        tab.setAttribute("aria-selected", String(selected));
        tab.setAttribute("tabindex", selected ? "0" : "-1");
        orderedPanels[index].hidden = !selected;
      });

      if (moveFocus) tabs[selectedIndex].focus();
    };

    tabset.classList.add("is-enhanced");
    activateTab(0);
    tablist.hidden = false;

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(index));
      tab.addEventListener("keydown", (event) => {
        const isRtl = window.getComputedStyle(tablist).direction === "rtl";
        let nextIndex;

        if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        } else if (event.key === "ArrowRight") {
          nextIndex = (index + (isRtl ? -1 : 1) + tabs.length) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index + (isRtl ? 1 : -1) + tabs.length) % tabs.length;
        } else {
          return;
        }

        event.preventDefault();
        activateTab(nextIndex, true);
      });
    });
  });
})();
