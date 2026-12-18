(() => {
  const tabsets = document.querySelectorAll("[data-case-tabs]");

  tabsets.forEach((tabset) => {
    const caseStudy = tabset.closest(".case-study");
    const entryCard = caseStudy
      ? null
      : tabset.closest(".experience-card, .project-card");
    const headingContainer = caseStudy ?? entryCard;
    const headingClass = caseStudy
      ? "case-study-heading"
      : "experience-tabs-heading";
    const titleSelector = caseStudy
      ? ":scope > .case-title"
      : ":scope > .entry-title";
    const existingHeading = headingContainer?.querySelector(
      `:scope > .${headingClass}`
    );
    const tablist =
      tabset.querySelector("[data-tablist]") ??
      existingHeading?.querySelector("[data-tablist]");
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

    if (headingContainer) {
      let heading = headingContainer.querySelector(
        `:scope > .${headingClass}`
      );
      if (!heading) {
        const title = headingContainer.querySelector(titleSelector);
        if (title) {
          heading = document.createElement("div");
          heading.className = headingClass;
          title.before(heading);
          heading.append(title);
        }
      }

      if (heading) heading.append(tablist);
    }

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

    const detailsPanel = panelsByName.get("details");
    const pdfDetailsLink = tablist.querySelector("[data-case-details-link]");
    if (pdfDetailsLink && detailsPanel?.id) {
      const resumeUrl = new URL(window.location.href);
      resumeUrl.hash = detailsPanel.id;
      pdfDetailsLink.href = resumeUrl.href;
    }

    const requestedPanelId = (() => {
      try {
        return decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return window.location.hash.slice(1);
      }
    })();
    const requestedPanelIndex = orderedPanels.findIndex(
      (panel) => panel.id === requestedPanelId
    );

    tabset.classList.add("is-enhanced");
    activateTab(requestedPanelIndex >= 0 ? requestedPanelIndex : 0);
    tablist.hidden = false;

    if (requestedPanelIndex >= 0) {
      window.requestAnimationFrame(() => {
        orderedPanels[requestedPanelIndex].scrollIntoView({ block: "start" });
      });
    }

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

  const printShortResume = () => {
    document.body.classList.add("short-resume-print");

    let printMedia;
    let cleanedUp = false;
    const cleanup = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      document.body.classList.remove("short-resume-print");
      window.removeEventListener("afterprint", cleanup);

      if (printMedia?.removeEventListener) {
        printMedia.removeEventListener("change", handlePrintMediaChange);
      } else if (printMedia?.removeListener) {
        printMedia.removeListener(handlePrintMediaChange);
      }
    };
    const handlePrintMediaChange = (event) => {
      if (!event.matches) cleanup();
    };

    window.addEventListener("afterprint", cleanup, { once: true });
    if (window.matchMedia) {
      printMedia = window.matchMedia("print");
      if (printMedia.addEventListener) {
        printMedia.addEventListener("change", handlePrintMediaChange);
      } else if (printMedia.addListener) {
        printMedia.addListener(handlePrintMediaChange);
      }
    }

    window.print();
    window.setTimeout(cleanup, 120000);
  };

  document.querySelectorAll("[data-short-print]").forEach((button) => {
    button.addEventListener("click", printShortResume);
  });
})();
