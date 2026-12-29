(function () {
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var themeLabel = document.getElementById("theme-label");
  var themeMeta = document.getElementById("meta-theme-color");
  var themeShots = Array.prototype.slice.call(document.querySelectorAll(".theme-shot"));
  var copyEmailBtn = document.getElementById("copy-email-btn");

  function syncShots(theme) {
    themeShots.forEach(function (img) {
      var next = img.getAttribute(theme === "light" ? "data-light" : "data-dark");
      if (next && img.getAttribute("src") !== next) {
        img.setAttribute("src", next);
      }
    });
  }

  function applyTheme(theme) {
    var isLight = theme === "light";
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#F6F5F1" : "#0C0C0E");
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isLight));
    }
    if (themeLabel) {
      themeLabel.textContent = isLight ? "Dark" : "Light";
    }
    syncShots(theme);
    try {
      localStorage.setItem("ray_portfolio_theme", theme);
    } catch (e) {}
  }

  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
    });
  }

  if (copyEmailBtn) {
    var defaultText = copyEmailBtn.textContent;
    copyEmailBtn.addEventListener("click", function () {
      var email = "vuphamanh2k7@gmail.com";
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        copyEmailBtn.textContent = email;
        return;
      }
      navigator.clipboard.writeText(email).then(
        function () {
          copyEmailBtn.textContent = "Copied email";
          setTimeout(function () {
            copyEmailBtn.textContent = defaultText;
          }, 1800);
        },
        function () {
          copyEmailBtn.textContent = email;
        }
      );
    });
  }

  function splitWordReveal(el) {
    if (el.dataset.wordRevealReady === "true") return;
    var text = el.textContent || "";
    var parts = text.split(/(\s+)/);
    var wordIndex = 0;

    el.textContent = "";
    el.setAttribute("aria-label", text.trim());

    parts.forEach(function (part) {
      if (!part.trim()) {
        el.appendChild(document.createTextNode(part));
        return;
      }
      var word = document.createElement("span");
      word.className = "word-reveal__word";
      word.setAttribute("aria-hidden", "true");
      word.style.setProperty("--word-index", wordIndex);
      word.textContent = part;
      el.appendChild(word);
      wordIndex += 1;
    });

    el.dataset.wordRevealReady = "true";
    el.classList.add("is-ready");
  }

  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-word-reveal]"));
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-ready", "is-visible");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    revealEls.forEach(function (el) {
      splitWordReveal(el);
      io.observe(el);
    });
  }
})();
