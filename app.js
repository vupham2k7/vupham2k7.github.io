(function () {
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var metaTheme = document.getElementById("meta-theme-color");
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".project-tab"));
  var previewPanel = document.getElementById("panel-preview");
  var previewImage = document.getElementById("preview-image");
  var previewSummary = document.getElementById("preview-summary");
  var previewMetrics = document.getElementById("preview-metrics");
  var previewPage = document.getElementById("preview-page");
  var previewRepo = document.getElementById("preview-repo");
  var activeTab = tabs[0] || null;
  var swapTimer = null;

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    try {
      localStorage.setItem("ray_portfolio_theme", theme);
    } catch (e) {}
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#fafafa" : "#141415");
    }
    if (themeToggle) {
      themeToggle.textContent = theme === "light" ? "Dark" : "Light";
      themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    }
    if (activeTab && previewImage) {
      var nextSrc = activeTab.getAttribute(theme === "light" ? "data-light" : "data-dark");
      if (nextSrc) previewImage.setAttribute("src", nextSrc);
    }
  }

  function selectTab(tab, moveFocus) {
    if (!tab || !previewImage) return;
    activeTab = tab;

    tabs.forEach(function (item) {
      var selected = item === tab;
      item.setAttribute("aria-selected", selected ? "true" : "false");
      item.setAttribute("tabindex", selected ? "0" : "-1");
    });

    if (moveFocus) tab.focus();
    if (previewPanel) previewPanel.setAttribute("aria-labelledby", tab.id);

    var theme = currentTheme();
    var nextSrc = tab.getAttribute(theme === "light" ? "data-light" : "data-dark");
    var nextAlt = tab.getAttribute("data-alt");
    var nextWidth = tab.getAttribute("data-width");
    var nextHeight = tab.getAttribute("data-height");

    if (previewSummary) previewSummary.textContent = tab.getAttribute("data-summary") || "";
    if (previewMetrics) previewMetrics.textContent = tab.getAttribute("data-metrics") || "";
    if (previewPage) previewPage.setAttribute("href", tab.getAttribute("data-page") || "#");
    if (previewRepo) previewRepo.setAttribute("href", tab.getAttribute("data-repo") || "#");

    if (nextSrc && previewImage.getAttribute("src") !== nextSrc) {
      if (swapTimer) window.clearTimeout(swapTimer);
      previewImage.classList.add("is-swapping");
      swapTimer = window.setTimeout(function () {
        previewImage.setAttribute("src", nextSrc);
        if (nextAlt) previewImage.setAttribute("alt", nextAlt);
        if (nextWidth) previewImage.setAttribute("width", nextWidth);
        if (nextHeight) previewImage.setAttribute("height", nextHeight);
        previewImage.classList.remove("is-swapping");
      }, 90);
    }
  }

  applyTheme(currentTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "light" ? "dark" : "light");
    });
  }

  tabs.forEach(function (tab, index) {
    tab.setAttribute("tabindex", index === 0 ? "0" : "-1");

    tab.addEventListener("click", function () {
      selectTab(tab, false);
    });

    tab.addEventListener("keydown", function (event) {
      var nextIndex = -1;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      }
      if (nextIndex >= 0) {
        event.preventDefault();
        selectTab(tabs[nextIndex], true);
      }
    });
  });
})();
